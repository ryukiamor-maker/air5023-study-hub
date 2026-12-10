import * as React from 'react';
import { ArrowUpRight, Lock, Play, Scissors, SkipBack, SkipForward, X } from '@/registry/qi/lib/icons';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import { ButtonGroup, ButtonGroupItem, ButtonGroupSeparator } from '@/registry/qi/ui/button-group';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/registry/qi/ui/dialog';
import { Tabs } from '@/registry/qi/ui/tabs';
import { IS_LOCAL_HOST } from '@/src/data/courseData';
import { useStudy } from '@/src/context/StudyContext';

const SPEED_OPTIONS = [
  { value: '1', label: '1.0x' },
  { value: '1.25', label: '1.25x' },
  { value: '1.5', label: '1.5x' },
  { value: '1.75', label: '1.75x' },
  { value: '2', label: '2.0x' },
] as const;

export function VideoDialog() {
  const {
    activeVideo,
    closeVideo,
    playbackSpeed,
    setPlaybackSpeed,
    stepVideo,
    canStepPrev,
    canStepNext,
  } = useStudy();
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  React.useEffect(() => {
    const v = videoRef.current;
    if (!v || !activeVideo) return;
    v.playbackRate = playbackSpeed;
  }, [playbackSpeed, activeVideo]);

  React.useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      const v = videoRef.current;
      if (!v) return;
      if (e.key === ' ') {
        e.preventDefault();
        if (v.paused) void v.play();
        else v.pause();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        v.currentTime = Math.min(v.duration || 0, v.currentTime + 5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        v.currentTime = Math.max(0, v.currentTime - 5);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeVideo]);

  return (
    <Dialog open={Boolean(activeVideo)} onOpenChange={(open) => !open && closeVideo()}>
      <DialogContent className="w-[min(980px,calc(100%-2rem))] gap-0 overflow-hidden! p-0!">
        {activeVideo && (
          <div className="flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge variant="accent" className="font-mono text-[11px]">
                    {activeVideo.code}
                  </StatusBadge>
                  {activeVideo.clipped && (
                    <StatusBadge variant="outline" className="gap-1 text-(--qi-warning)">
                      <Scissors className="size-3" aria-hidden="true" />
                      <span>精剪版</span>
                    </StatusBadge>
                  )}
                  <DialogTitle className="truncate text-base">{activeVideo.shortTitle}</DialogTitle>
                </div>
                <DialogDescription className="mt-1! truncate font-mono text-[11.5px]">
                  {IS_LOCAL_HOST ? activeVideo.relPath : activeVideo.fullTitle}
                  {activeVideo.clipDesc ? ` · ${activeVideo.clipDesc}` : ''}
                </DialogDescription>
              </div>
              <DialogClose variant="quiet" className="h-8! px-3! text-xs!">
                <X className="size-3.5" aria-hidden="true" />
                <span>关闭</span>
              </DialogClose>
            </div>

            {/* Video Stage: Local HTML5 stream vs Online Bilibili Bridge */}
            {IS_LOCAL_HOST ? (
              <div className="relative bg-black">
                <video
                  ref={videoRef}
                  key={activeVideo.id}
                  src={activeVideo.url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    e.currentTarget.playbackRate = playbackSpeed;
                  }}
                  className="block max-h-[65dvh] w-full outline-none"
                />
              </div>
            ) : (
              <div className="flex flex-col items-start gap-4 bg-(--qi-wash) px-6 py-8">
                {activeVideo.biliUrl ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge variant="secondary" className="font-mono text-[11px]">
                        线上 B 站直达模式
                      </StatusBadge>
                      <StatusBadge variant="outline" className="font-mono text-[11px] tabular-nums">
                        时长 {activeVideo.durationStr}
                      </StatusBadge>
                    </div>
                    <p className="max-w-[58ch] text-body leading-relaxed text-(--qi-ink-2)">
                      线上公开版不包含 9.2 GB 本地视频文件；点击下方按钮可直接跳转 B 站对应分集观看（已自动附带分 P 与精剪起始时间戳）。
                    </p>
                    {activeVideo.clipped && activeVideo.clipDesc && (
                      <div className="rounded-xl bg-card px-4 py-3 text-small text-foreground ring-1 ring-inset ring-border">
                        <strong className="mr-2">建议精看片段：</strong>
                        <span className="font-mono">{activeVideo.clipDesc}</span>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Button
                        size="md"
                        material="tinted"
                        pull={false}
                        className="bg-(--qi-accent) text-(--qi-on-accent)"
                        asChild
                      >
                        <a href={activeVideo.biliUrl} target="_blank" rel="noopener noreferrer">
                          <Play className="size-4" aria-hidden="true" />
                          <span>
                            {activeVideo.clipped
                              ? '前往 B 站对应片段观看'
                              : '前往 B 站对应分集观看'}
                          </span>
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
                      <span>校内原课导学录屏（仅本地模式播放）</span>
                    </div>
                    <p className="max-w-[58ch] text-body text-(--qi-ink-2)">
                      本条为课程文件夹内的本地录屏（<code className="font-mono text-xs">{activeVideo.fullTitle}</code>），线上公开版已做隐私脱敏，不上传至公网仓库。请在本机运行工作台观看。
                    </p>
                  </>
                )}
              </div>
            )}

            {/* Controls bar: all controls sm (32px), >= 8px gap */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3">
              <div className="flex flex-wrap items-center gap-3">
                {IS_LOCAL_HOST ? (
                  <>
                    <Tabs<string>
                      aria-label="播放倍速"
                      size="sm"
                      value={String(playbackSpeed)}
                      onValueChange={(val) => setPlaybackSpeed(Number(val))}
                      options={SPEED_OPTIONS}
                    />
                    <span className="hidden text-xs text-muted-foreground lg:inline">
                      空格 暂停 · ←/→ 快退进 5s · Esc 关闭
                    </span>
                  </>
                ) : (
                  <span className="font-mono text-xs text-muted-foreground">
                    {activeVideo.biliUrl || '仅限本机访问'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <ButtonGroup size="sm" aria-label="切换上下视频">
                  <ButtonGroupItem disabled={!canStepPrev} onClick={() => stepVideo(-1)}>
                    <SkipBack className="size-3.5" aria-hidden="true" />
                    <span>上一个</span>
                  </ButtonGroupItem>
                  <ButtonGroupSeparator />
                  <ButtonGroupItem disabled={!canStepNext} onClick={() => stepVideo(1)}>
                    <span>下一个</span>
                    <SkipForward className="size-3.5" aria-hidden="true" />
                  </ButtonGroupItem>
                </ButtonGroup>

                {(IS_LOCAL_HOST || activeVideo.biliUrl) && (
                  <Button size="sm" material="clear" pull={false} asChild>
                    <a
                      href={IS_LOCAL_HOST ? activeVideo.url : activeVideo.biliUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{IS_LOCAL_HOST ? '新标签打开' : 'B 站原链'}</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
