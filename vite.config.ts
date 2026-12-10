import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));
const COURSE_DIR =
  process.env.AIR5023_COURSE_DIR ||
  '/Users/amor/Desktop/Education/CUHK-shenzhen/Courses/2026-2027 term 1/AIR 5023';

const MIME_MAP: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.md': 'text/plain; charset=utf-8',
};

function createCourseMediaHandler() {
  const rootResolved = path.resolve(COURSE_DIR);

  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const rawUrl = req.url ?? '';
    if (!rawUrl.startsWith('/course-media/')) {
      next();
      return;
    }

    const relEncoded = rawUrl.slice('/course-media/'.length).split('?')[0];
    let relDecoded: string;
    try {
      relDecoded = decodeURIComponent(relEncoded);
    } catch {
      res.statusCode = 400;
      res.end('Bad URL encoding');
      return;
    }

    const fullPath = path.resolve(rootResolved, relDecoded);
    if (!fullPath.startsWith(rootResolved + path.sep) || !fs.existsSync(fullPath)) {
      res.statusCode = 404;
      res.end('File not found');
      return;
    }

    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) {
      res.statusCode = 404;
      res.end('Not a file');
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_MAP[ext] || 'application/octet-stream';
    const total = stat.size;
    const range = req.headers.range;

    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (!m) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${total}`);
        res.end();
        return;
      }
      const start = m[1] ? Number.parseInt(m[1], 10) : 0;
      const end = m[2] ? Math.min(Number.parseInt(m[2], 10), total - 1) : total - 1;
      if (start >= total || start > end) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${total}`);
        res.end();
        return;
      }
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Length', String(end - start + 1));
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'no-cache');
      fs.createReadStream(fullPath, { start, end }).pipe(res);
      return;
    }

    res.statusCode = 200;
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Length', String(total));
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'no-cache');
    fs.createReadStream(fullPath).pipe(res);
  };
}

function readLocalDeepSeekKey(): string {
  if (process.env.DEEPSEEK_API_KEY?.trim()) {
    return process.env.DEEPSEEK_API_KEY.trim();
  }
  const envPath = path.join(projectRoot, '.env.local');
  if (!fs.existsSync(envPath)) return '';
  try {
    const raw = fs.readFileSync(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const m = /^DEEPSEEK_API_KEY\s*=\s*(.+)$/.exec(trimmed);
      if (m) {
        return m[1].trim().replace(/^['"]|['"]$/g, '');
      }
    }
  } catch {
    return '';
  }
  return '';
}

function createLocalDeepSeekHandler() {
  return (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const rawUrl = (req.url ?? '').split('?')[0];
    if (!rawUrl.startsWith('/__local-deepseek/')) {
      next();
      return;
    }

    const remote = req.socket.remoteAddress ?? '';
    const isLoopback =
      remote === '127.0.0.1' ||
      remote === '::1' ||
      remote === '::ffff:127.0.0.1';
    if (!isLoopback) {
      res.statusCode = 403;
      res.end(JSON.stringify({ error: 'Loopback access only' }));
      return;
    }

    const apiKey = readLocalDeepSeekKey();

    if (rawUrl === '/__local-deepseek/status' && req.method === 'GET') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify({ configured: Boolean(apiKey) }));
      return;
    }

    if (rawUrl === '/__local-deepseek/chat/completions' && req.method === 'POST') {
      if (!apiKey) {
        res.statusCode = 401;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: { message: 'Local DEEPSEEK_API_KEY not configured' } }));
        return;
      }

      const chunks: Buffer[] = [];
      req.on('data', (chunk: Buffer) => chunks.push(chunk));
      req.on('end', async () => {
        const controller = new AbortController();
        res.on('close', () => {
          if (!res.writableEnded) controller.abort();
        });

        try {
          const bodyStr = Buffer.concat(chunks).toString('utf8');
          const upstream = await fetch('https://api.deepseek.com/chat/completions', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
            },
            body: bodyStr,
            signal: controller.signal,
          });

          res.statusCode = upstream.status;
          const contentType = upstream.headers.get('content-type') || 'application/json; charset=utf-8';
          res.setHeader('Content-Type', contentType);
          res.setHeader('Cache-Control', 'no-cache');
          if (contentType.includes('text/event-stream')) {
            res.setHeader('Connection', 'keep-alive');
            res.setHeader('X-Accel-Buffering', 'no');
          }

          if (!upstream.body) {
            const text = await upstream.text();
            res.end(text);
            return;
          }

          const reader = upstream.body.getReader();
          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              if (value) res.write(Buffer.from(value));
            }
          } finally {
            reader.releaseLock();
          }
          res.end();
        } catch (err) {
          if (controller.signal.aborted) {
            if (!res.writableEnded) res.end();
            return;
          }
          if (!res.headersSent) {
            res.statusCode = 502;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(
              JSON.stringify({
                error: { message: err instanceof Error ? err.message : 'Upstream proxy failed' },
              }),
            );
          } else if (!res.writableEnded) {
            res.end();
          }
        }
      });
      return;
    }

    res.statusCode = 404;
    res.end('Not found');
  };
}

function localDeepSeekPlugin(): Plugin {
  const handler = createLocalDeepSeekHandler();
  return {
    name: 'air5023-local-deepseek-proxy',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

function courseMediaPlugin(): Plugin {
  const handler = createCourseMediaHandler();
  return {
    name: 'air5023-course-media',
    configureServer(server) {
      server.middlewares.use(handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handler);
    },
  };
}

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': projectRoot,
    },
  },
  plugins: [tailwindcss(), react(), courseMediaPlugin(), localDeepSeekPlugin()],
  server: {
    host: '127.0.0.1',
    port: 4188,
  },
  preview: {
    host: '127.0.0.1',
    port: 4188,
  },
});
