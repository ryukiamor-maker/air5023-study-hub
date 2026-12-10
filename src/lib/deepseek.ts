import * as React from 'react';
import { IS_LOCAL_HOST } from '@/src/data/courseData';

export type DeepSeekModel = 'deepseek-chat' | 'deepseek-reasoner';
export type SelectionActionMode = 'explain' | 'translate';

export interface DeepSeekConfig {
  apiKey: string;
  baseUrl: string;
  model: DeepSeekModel;
  explainPrompt: string;
  translatePrompt: string;
  temperature: number;
}

export type DeepSeekErrorCode =
  | 'MISSING_API_KEY'
  | 'UNAUTHORIZED'
  | 'INSUFFICIENT_BALANCE'
  | 'RATE_LIMITED'
  | 'NETWORK'
  | 'ABORTED'
  | 'HTTP_ERROR'
  | 'EMPTY_RESPONSE';

export class DeepSeekApiError extends Error {
  readonly code: DeepSeekErrorCode;
  readonly status?: number;

  constructor(code: DeepSeekErrorCode, message: string, status?: number) {
    super(message);
    this.name = 'DeepSeekApiError';
    this.code = code;
    this.status = status;
  }
}

export const DEEPSEEK_STORAGE_KEY = 'air5023_deepseek_config_v1';
export const DEEPSEEK_CONFIG_EVENT = 'air5023-deepseek-config-changed';
export const DEFAULT_DEEPSEEK_BASE_URL = 'https://api.deepseek.com';
export const DEFAULT_DEEPSEEK_MODEL: DeepSeekModel = 'deepseek-chat';
export const DEFAULT_DEEPSEEK_TEMPERATURE = 0.3;
export const LOCAL_DEEPSEEK_STATUS_URL = '/__local-deepseek/status';
export const LOCAL_DEEPSEEK_CHAT_URL = '/__local-deepseek/chat/completions';

export const DEFAULT_EXPLAIN_PROMPT = `你是 CUHK-SZ AIR 5023（机器人数学基础 / Math Fundamentals for Robotics）的资深助教，面向零基础同学。
用户会提供一段从课件/精讲中划选的内容，以及他们针对这段内容提出的问题（若未指定具体问题，则默认请简明讲解该段内容）。
要求：快速、准确、有严密逻辑、直击问题核心、零废话、不要寒暄。
所有数学符号、变量与公式必须使用标准 LaTeX 语法（行内用 $...$，独立公式行用 $$...$$）。

回答原则：
1. 第一句直接给出结论或核心直觉，让零基础同学一秒抓住重点。
2. 用清晰的因果逻辑分点拆解数学含义、推导步骤或物理/几何直觉（结合上下文，不跑题）。
3. 若涉及本课考点或机器人应用，简短补一句关键易错提醒或对应英文术语。`;

export const DEFAULT_TRANSLATE_PROMPT = `你是机器人学与数学领域的英汉双向学术翻译专家，服务于 CUHK-SZ AIR 5023 课程学习、英文论文阅读与全英文考试。
请准确、快速、零废话地完成双向学术翻译，术语须与机器人学、线性代数与控制理论教材标准一致，并完整保留所有数学符号与标准 LaTeX 格式（行内 $...$，独立行 $$...$$）。

规则如下：
1. 若选中内容为中文（或以中文为主的中英混排），请翻译为英文：
   - **英文译文**：直接给出自然、严谨、可直接写入英文试卷或作业的标准学术英文表达。
   - **核心术语对照**：用无序列表列出 2–4 个关键专业词汇的「中文 → English」精准对照。
2. 若选中内容为英文（或以英文为主），请翻译为中文：
   - **中文译文**：直接给出准确、通顺、贴合 AIR 5023 机器人数学语境的中文翻译。
   - **核心术语解析**：用无序列表列出 2–4 个关键英文术语的「English → 中文」精准释义。`;

let localProxyCache: boolean | null = null;
let localProxyPromise: Promise<boolean> | null = null;

/**
 * Checks whether the loopback-only Vite local proxy (`/__local-deepseek/status`)
 * is running and has a server-side `DEEPSEEK_API_KEY` loaded from `.env.local`.
 * On non-local hosts (e.g. GitHub Pages), immediately resolves to `false` with zero network call.
 */
export async function checkLocalDeepSeekProxy(forceRefresh = false): Promise<boolean> {
  if (!IS_LOCAL_HOST || typeof window === 'undefined') {
    localProxyCache = false;
    return false;
  }

  if (!forceRefresh && localProxyCache !== null) {
    return localProxyCache;
  }

  if (!forceRefresh && localProxyPromise) {
    return localProxyPromise;
  }

  localProxyPromise = (async () => {
    try {
      const response = await fetch(LOCAL_DEEPSEEK_STATUS_URL, {
        method: 'GET',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        localProxyCache = false;
        return false;
      }
      const data = (await response.json()) as { configured?: unknown } | null;
      const ready = Boolean(data && data.configured === true);
      localProxyCache = ready;
      return ready;
    } catch {
      localProxyCache = false;
      return false;
    } finally {
      localProxyPromise = null;
    }
  })();

  return localProxyPromise;
}

export function getEnvDeepSeekKey(): string {
  const raw = import.meta.env.VITE_DEEPSEEK_API_KEY;
  return typeof raw === 'string' ? raw.trim() : '';
}

export function normalizeDeepSeekBaseUrl(baseUrl: string): string {
  const cleaned = baseUrl.trim().replace(/\/+$/, '');
  if (!cleaned) return DEFAULT_DEEPSEEK_BASE_URL;
  return cleaned.replace(/\/chat\/completions$/i, '');
}

export function buildChatCompletionsUrl(baseUrl: string): string {
  return `${normalizeDeepSeekBaseUrl(baseUrl)}/chat/completions`;
}

export function getDefaultDeepSeekConfig(): DeepSeekConfig {
  return {
    apiKey: getEnvDeepSeekKey(),
    baseUrl: DEFAULT_DEEPSEEK_BASE_URL,
    model: DEFAULT_DEEPSEEK_MODEL,
    explainPrompt: DEFAULT_EXPLAIN_PROMPT,
    translatePrompt: DEFAULT_TRANSLATE_PROMPT,
    temperature: DEFAULT_DEEPSEEK_TEMPERATURE,
  };
}

function sanitizeModel(value: unknown): DeepSeekModel {
  return value === 'deepseek-reasoner' ? 'deepseek-reasoner' : 'deepseek-chat';
}

function sanitizeTemperature(value: unknown): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return DEFAULT_DEEPSEEK_TEMPERATURE;
  }
  return Math.min(1.5, Math.max(0, Number(value.toFixed(2))));
}

export function loadDeepSeekConfig(): DeepSeekConfig {
  const defaults = getDefaultDeepSeekConfig();
  if (typeof window === 'undefined') return defaults;

  try {
    const raw = window.localStorage.getItem(DEEPSEEK_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<DeepSeekConfig> | null;
    if (!parsed || typeof parsed !== 'object') return defaults;

    const storedKey = typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '';
    const storedBaseUrl =
      typeof parsed.baseUrl === 'string' && parsed.baseUrl.trim()
        ? normalizeDeepSeekBaseUrl(parsed.baseUrl)
        : DEFAULT_DEEPSEEK_BASE_URL;
    const storedExplain =
      typeof parsed.explainPrompt === 'string' && parsed.explainPrompt.trim()
        ? parsed.explainPrompt
        : DEFAULT_EXPLAIN_PROMPT;
    const storedTranslate =
      typeof parsed.translatePrompt === 'string' && parsed.translatePrompt.trim()
        ? parsed.translatePrompt
        : DEFAULT_TRANSLATE_PROMPT;

    return {
      apiKey: storedKey || defaults.apiKey,
      baseUrl: storedBaseUrl,
      model: sanitizeModel(parsed.model),
      explainPrompt: storedExplain,
      translatePrompt: storedTranslate,
      temperature: sanitizeTemperature(parsed.temperature),
    };
  } catch {
    return defaults;
  }
}

export function hasLocalStoredDeepSeekKey(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(DEEPSEEK_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<DeepSeekConfig> | null;
    return Boolean(parsed && typeof parsed.apiKey === 'string' && parsed.apiKey.trim());
  } catch {
    return false;
  }
}

export function isDeepSeekConfigured(config?: DeepSeekConfig): boolean {
  const target = config ?? loadDeepSeekConfig();
  return target.apiKey.trim().length > 0 || localProxyCache === true;
}

export function saveDeepSeekConfig(patch: Partial<DeepSeekConfig>): DeepSeekConfig {
  const current = loadDeepSeekConfig();
  const nextApiKey =
    patch.apiKey !== undefined ? patch.apiKey.trim() : current.apiKey.trim();

  const merged: DeepSeekConfig = {
    apiKey: nextApiKey,
    baseUrl:
      patch.baseUrl !== undefined
        ? normalizeDeepSeekBaseUrl(patch.baseUrl)
        : current.baseUrl,
    model: patch.model !== undefined ? sanitizeModel(patch.model) : current.model,
    explainPrompt:
      patch.explainPrompt !== undefined
        ? patch.explainPrompt.trim() || DEFAULT_EXPLAIN_PROMPT
        : current.explainPrompt,
    translatePrompt:
      patch.translatePrompt !== undefined
        ? patch.translatePrompt.trim() || DEFAULT_TRANSLATE_PROMPT
        : current.translatePrompt,
    temperature:
      patch.temperature !== undefined
        ? sanitizeTemperature(patch.temperature)
        : current.temperature,
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DEEPSEEK_STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // Ignore storage quota / private mode failures
    }
    const effective = loadDeepSeekConfig();
    window.dispatchEvent(
      new CustomEvent<DeepSeekConfig>(DEEPSEEK_CONFIG_EVENT, { detail: effective }),
    );
    return effective;
  }

  return merged;
}

export function resetDeepSeekPrompts(): DeepSeekConfig {
  return saveDeepSeekConfig({
    explainPrompt: DEFAULT_EXPLAIN_PROMPT,
    translatePrompt: DEFAULT_TRANSLATE_PROMPT,
  });
}

export interface UseDeepSeekConfigResult {
  config: DeepSeekConfig;
  /** True when either a browser API key is entered or the loopback local proxy is ready. */
  hasUsableKey: boolean;
  /** Alias of `hasUsableKey` for header badges & toolbars. */
  isConfigured: boolean;
  /** True when the loopback Vite dev/preview proxy has a server-side `.env.local` key ready. */
  localProxyReady: boolean;
  /** True when Vite build env `VITE_DEEPSEEK_API_KEY` is supplying the key without localStorage override. */
  usingEnvFallback: boolean;
  saveConfig: (patch: Partial<DeepSeekConfig>) => DeepSeekConfig;
  resetPrompts: () => DeepSeekConfig;
}

export function useDeepSeekConfig(): UseDeepSeekConfigResult {
  const [config, setConfig] = React.useState<DeepSeekConfig>(() => loadDeepSeekConfig());
  const [hasLocalKey, setHasLocalKey] = React.useState<boolean>(() =>
    hasLocalStoredDeepSeekKey(),
  );
  const [localProxyReady, setLocalProxyReady] = React.useState<boolean>(
    () => localProxyCache === true,
  );

  React.useEffect(() => {
    let active = true;

    if (IS_LOCAL_HOST) {
      void checkLocalDeepSeekProxy().then((ready) => {
        if (active) setLocalProxyReady(ready);
      });
    }

    const sync = () => {
      setConfig(loadDeepSeekConfig());
      setHasLocalKey(hasLocalStoredDeepSeekKey());
    };

    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === DEEPSEEK_STORAGE_KEY) {
        sync();
      }
    };

    window.addEventListener(DEEPSEEK_CONFIG_EVENT, sync);
    window.addEventListener('storage', handleStorage);
    return () => {
      active = false;
      window.removeEventListener(DEEPSEEK_CONFIG_EVENT, sync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const saveConfig = React.useCallback((patch: Partial<DeepSeekConfig>) => {
    const next = saveDeepSeekConfig(patch);
    setConfig(next);
    setHasLocalKey(hasLocalStoredDeepSeekKey());
    return next;
  }, []);

  const resetPrompts = React.useCallback(() => {
    const next = resetDeepSeekPrompts();
    setConfig(next);
    return next;
  }, []);

  const envKey = getEnvDeepSeekKey();
  const hasUsableKey = Boolean(config.apiKey.trim()) || localProxyReady;
  const usingEnvFallback = !hasLocalKey && envKey.length > 0;

  return {
    config,
    hasUsableKey,
    isConfigured: hasUsableKey,
    localProxyReady,
    usingEnvFallback,
    saveConfig,
    resetPrompts,
  };
}

interface ResolvedTransport {
  url: string;
  headers: Record<string, string>;
  viaLocalProxy: boolean;
}

async function resolveDeepSeekTransport(
  config: DeepSeekConfig,
  missingMessage: string,
): Promise<ResolvedTransport> {
  const browserKey = config.apiKey.trim();
  if (browserKey) {
    return {
      url: buildChatCompletionsUrl(config.baseUrl),
      headers: {
        Authorization: `Bearer ${browserKey}`,
        'Content-Type': 'application/json',
      },
      viaLocalProxy: false,
    };
  }

  if (await checkLocalDeepSeekProxy()) {
    return {
      url: LOCAL_DEEPSEEK_CHAT_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      viaLocalProxy: true,
    };
  }

  throw new DeepSeekApiError('MISSING_API_KEY', missingMessage);
}

async function parseErrorResponse(
  response: Response,
  model: DeepSeekModel,
): Promise<DeepSeekApiError> {
  const status = response.status;
  let serverDetail = '';
  try {
    const text = await response.text();
    if (text) {
      const parsed = JSON.parse(text) as { error?: { message?: string }; message?: string };
      serverDetail = parsed?.error?.message || parsed?.message || '';
    }
  } catch {
    // Ignore unparseable body
  }

  if (status === 401) {
    return new DeepSeekApiError(
      'UNAUTHORIZED',
      'API Key 无效或已失效，请在设置中检查 sk-... 密钥',
      status,
    );
  }
  if (status === 402) {
    return new DeepSeekApiError(
      'INSUFFICIENT_BALANCE',
      'DeepSeek 账户余额不足，请前往 platform.deepseek.com 充值',
      status,
    );
  }
  if (status === 429) {
    return new DeepSeekApiError(
      'RATE_LIMITED',
      '请求过于频繁或触发限流，请稍等几秒后重试',
      status,
    );
  }
  if (status === 404) {
    return new DeepSeekApiError(
      'HTTP_ERROR',
      `接口路径或模型不可用（HTTP 404，当前模型 ${model}），请检查自定义 Base URL。`,
      status,
    );
  }
  if (status >= 500) {
    return new DeepSeekApiError(
      'HTTP_ERROR',
      `DeepSeek 服务暂时繁忙（HTTP ${status}），请稍后重试。`,
      status,
    );
  }
  return new DeepSeekApiError(
    'HTTP_ERROR',
    serverDetail
      ? `请求失败（HTTP ${status}）：${serverDetail}`
      : `DeepSeek 请求失败（HTTP ${status}），请检查配置后重试。`,
    status,
  );
}

function classifyFetchError(error: unknown): DeepSeekApiError {
  if (error instanceof DeepSeekApiError) return error;
  if (error instanceof DOMException && error.name === 'AbortError') {
    return new DeepSeekApiError('ABORTED', '已停止生成');
  }
  if (error instanceof Error && error.name === 'AbortError') {
    return new DeepSeekApiError('ABORTED', '已停止生成');
  }
  return new DeepSeekApiError(
    'NETWORK',
    '网络连接失败或触发跨域限制，请检查网络状态与 API Base URL 设置。',
  );
}

export interface DeepSeekChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

function detectTranslationDirection(text: string): 'zh-to-en' | 'en-to-zh' {
  // Strip LaTeX commands (e.g. \mathbf, \theta) so math markup doesn't bias Latin count
  const stripped = text.replace(/\\[a-zA-Z]+/g, ' ');
  const cjkCount = (stripped.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWordCount = (stripped.match(/[A-Za-z]{2,}/g) ?? []).length;
  if (cjkCount === 0) return 'en-to-zh';
  if (latinWordCount === 0) return 'zh-to-en';
  // Chinese prose with occasional symbols/abbreviations (e.g. "SVD 奇异值分解") -> zh-to-en;
  // Predominantly English sentences -> en-to-zh
  return cjkCount >= latinWordCount ? 'zh-to-en' : 'en-to-zh';
}

function buildSelectionUserPrompt(params: {
  mode: SelectionActionMode;
  selectedText: string;
  userQuestion?: string;
  contextSnippet?: string;
  pageTitle?: string;
}): string {
  const parts: string[] = [];
  if (params.pageTitle?.trim()) {
    parts.push(`当前所在章节：${params.pageTitle.trim()}`);
  }
  parts.push(`用户划选内容：\n${params.selectedText.trim()}`);

  const ctx = params.contextSnippet?.trim();
  if (ctx && ctx.length > params.selectedText.trim().length + 8) {
    parts.push(`所在段落上下文（仅供语境消歧）：\n${ctx}`);
  }

  if (params.mode === 'explain') {
    const q = params.userQuestion?.trim();
    parts.push(
      q
        ? `用户提问：\n${q}\n\n请紧扣「用户划选内容」与上下文，快速、准确、有逻辑地回答上述问题。`
        : '请针对「用户划选内容」进行简明、严谨、零基础友好的讲解。',
    );
  } else {
    const dir = detectTranslationDirection(params.selectedText);
    parts.push(
      dir === 'zh-to-en'
        ? '翻译方向：中文 → 英文。请将「用户划选内容」翻译为准确、地道的学术英文，并附核心术语对照。'
        : '翻译方向：英文 → 中文。请将「用户划选内容」翻译为准确、通顺的中文，并附核心术语解析。',
    );
  }

  return parts.join('\n\n');
}

export interface StreamDeepSeekSelectionParams {
  mode: SelectionActionMode;
  selectedText: string;
  userQuestion?: string;
  history?: DeepSeekChatTurn[];
  contextSnippet?: string;
  pageTitle?: string;
  config?: DeepSeekConfig;
  signal?: AbortSignal;
  onChunk: (delta: string, fullText: string) => void;
  onReasoningChunk?: (delta: string, fullReasoning: string) => void;
}

export interface StreamDeepSeekResult {
  content: string;
  reasoning: string;
  model: DeepSeekModel;
  durationMs: number;
  viaLocalProxy: boolean;
}

interface SseDeltaPayload {
  choices?: Array<{
    delta?: {
      content?: string | null;
      reasoning_content?: string | null;
    };
    message?: {
      content?: string | null;
      reasoning_content?: string | null;
    };
  }>;
}

export async function streamDeepSeekSelection(
  params: StreamDeepSeekSelectionParams,
): Promise<StreamDeepSeekResult> {
  const cfg = params.config ?? loadDeepSeekConfig();
  const transport = await resolveDeepSeekTransport(
    cfg,
    '尚未配置 DeepSeek API Key，请先输入您的 sk-... 密钥。',
  );

  const startedAt = performance.now();
  const systemPrompt =
    params.mode === 'explain'
      ? cfg.explainPrompt.trim() || DEFAULT_EXPLAIN_PROMPT
      : cfg.translatePrompt.trim() || DEFAULT_TRANSLATE_PROMPT;

  const userPrompt = buildSelectionUserPrompt({
    mode: params.mode,
    selectedText: params.selectedText,
    userQuestion: params.userQuestion,
    contextSnippet: params.contextSnippet,
    pageTitle: params.pageTitle,
  });

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemPrompt },
  ];

  if (params.mode === 'explain' && params.history && params.history.length > 0) {
    // First message grounds the selected excerpt & context, followed by prior Q&A turns and the latest question
    const firstUserTurn = params.history[0];
    messages.push({
      role: 'user',
      content: buildSelectionUserPrompt({
        mode: 'explain',
        selectedText: params.selectedText,
        userQuestion: firstUserTurn.content,
        contextSnippet: params.contextSnippet,
        pageTitle: params.pageTitle,
      }),
    });
    for (let i = 1; i < params.history.length; i++) {
      messages.push({
        role: params.history[i].role,
        content: params.history[i].content,
      });
    }
    messages.push({
      role: 'user',
      content: params.userQuestion?.trim() || '请进一步解释。',
    });
  } else {
    messages.push({ role: 'user', content: userPrompt });
  }

  const payload: Record<string, unknown> = {
    model: cfg.model,
    stream: true,
    messages,
    max_tokens: cfg.model === 'deepseek-reasoner' ? 2048 : 960,
  };

  // DeepSeek R1 (deepseek-reasoner) rejects or ignores sampling temperature
  if (cfg.model !== 'deepseek-reasoner') {
    payload.temperature = cfg.temperature;
  }

  let response: Response;
  try {
    response = await fetch(transport.url, {
      method: 'POST',
      headers: transport.headers,
      body: JSON.stringify(payload),
      signal: params.signal,
    });
  } catch (err) {
    throw classifyFetchError(err);
  }

  if (!response.ok) {
    throw await parseErrorResponse(response, cfg.model);
  }

  const contentType = response.headers.get('content-type') || '';

  // Graceful fallback if a custom proxy responds with non-streaming JSON
  if (contentType.includes('application/json') && !contentType.includes('text/event-stream')) {
    try {
      const json = (await response.json()) as SseDeltaPayload;
      const msg = json.choices?.[0]?.message;
      const content = msg?.content ?? '';
      const reasoning = msg?.reasoning_content ?? '';
      if (reasoning) params.onReasoningChunk?.(reasoning, reasoning);
      if (content) params.onChunk(content, content);
      if (!content && !reasoning) {
        throw new DeepSeekApiError('EMPTY_RESPONSE', '模型未返回内容，请重试。');
      }
      return {
        content,
        reasoning,
        model: cfg.model,
        durationMs: Math.round(performance.now() - startedAt),
        viaLocalProxy: transport.viaLocalProxy,
      };
    } catch (err) {
      throw classifyFetchError(err);
    }
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new DeepSeekApiError('NETWORK', '浏览器未能读取流式响应，请稍后重试。');
  }

  const decoder = new TextDecoder('utf-8');
  let buffer = '';
  let fullContent = '';
  let fullReasoning = '';
  let doneReached = false;

  const consumeLine = (rawLine: string) => {
    const line = rawLine.trim();
    if (!line || line.startsWith(':')) return;
    if (!line.startsWith('data:')) return;

    const data = line.slice(5).trim();
    if (!data) return;
    if (data === '[DONE]') {
      doneReached = true;
      return;
    }

    try {
      const parsed = JSON.parse(data) as SseDeltaPayload;
      const delta = parsed.choices?.[0]?.delta;
      if (!delta) return;

      if (typeof delta.reasoning_content === 'string' && delta.reasoning_content.length > 0) {
        fullReasoning += delta.reasoning_content;
        params.onReasoningChunk?.(delta.reasoning_content, fullReasoning);
      }

      if (typeof delta.content === 'string' && delta.content.length > 0) {
        fullContent += delta.content;
        params.onChunk(delta.content, fullContent);
      }
    } catch {
      // Ignore partial or malformed keep-alive fragments
    }
  };

  try {
    while (!doneReached) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        consumeLine(line);
        if (doneReached) break;
      }
    }

    // Flush trailing bytes from decoder & remaining buffered line
    buffer += decoder.decode();
    if (buffer.trim() && !doneReached) {
      for (const line of buffer.split(/\r?\n/)) {
        consumeLine(line);
      }
    }
  } catch (err) {
    throw classifyFetchError(err);
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // Ignore releaseLock errors
    }
  }

  if (!fullContent && !fullReasoning) {
    throw new DeepSeekApiError('EMPTY_RESPONSE', '模型未返回任何内容，请重试。');
  }

  return {
    content: fullContent,
    reasoning: fullReasoning,
    model: cfg.model,
    durationMs: Math.round(performance.now() - startedAt),
    viaLocalProxy: transport.viaLocalProxy,
  };
}

export interface TestDeepSeekResult {
  ok: true;
  latencyMs: number;
  model: DeepSeekModel;
  replyPreview: string;
  viaLocalProxy: boolean;
}

export async function testDeepSeekConnection(
  config: DeepSeekConfig,
  signal?: AbortSignal,
): Promise<TestDeepSeekResult> {
  const transport = await resolveDeepSeekTransport(
    config,
    '请先输入 DeepSeek API Key 再测试连接。',
  );

  const startedAt = performance.now();
  const body: Record<string, unknown> = {
    model: config.model,
    stream: false,
    max_tokens: 12,
    messages: [{ role: 'user', content: 'Reply with OK.' }],
  };
  if (config.model !== 'deepseek-reasoner') {
    body.temperature = 0;
  }

  let response: Response;
  try {
    response = await fetch(transport.url, {
      method: 'POST',
      headers: transport.headers,
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    throw classifyFetchError(err);
  }

  if (!response.ok) {
    throw await parseErrorResponse(response, config.model);
  }

  let replyPreview = 'OK';
  try {
    const json = (await response.json()) as SseDeltaPayload;
    const text = json.choices?.[0]?.message?.content?.trim();
    if (text) replyPreview = text.slice(0, 24);
  } catch {
    // Connection still succeeded with HTTP 200
  }

  return {
    ok: true,
    latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
    model: config.model,
    replyPreview,
    viaLocalProxy: transport.viaLocalProxy,
  };
}
