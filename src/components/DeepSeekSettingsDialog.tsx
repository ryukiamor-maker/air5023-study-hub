import * as React from 'react';
import {
  ArrowUpRight,
  Check,
  CircleAlert,
  CircleCheck,
  Eye,
  EyeOff,
  LoaderCircle,
  Lock,
  RotateCw,
  Sparkles,
  X,
  Zap,
} from '@/registry/qi/lib/icons';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/registry/qi/ui/accordion';
import { StatusBadge } from '@/registry/qi/ui/badge';
import { Button } from '@/registry/qi/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from '@/registry/qi/ui/dialog';
import { Field, FieldDescription, FieldLabel, Input, Textarea } from '@/registry/qi/ui/input';
import { Tabs } from '@/registry/qi/ui/tabs';
import { toast } from '@/registry/qi/ui/toast';
import {
  DEFAULT_DEEPSEEK_BASE_URL,
  DEFAULT_EXPLAIN_PROMPT,
  DEFAULT_TRANSLATE_PROMPT,
  DeepSeekApiError,
  loadDeepSeekConfig,
  normalizeDeepSeekBaseUrl,
  testDeepSeekConnection,
  useDeepSeekConfig,
  type DeepSeekConfig,
  type DeepSeekModel,
} from '@/src/lib/deepseek';

type TestState =
  | { kind: 'idle' }
  | { kind: 'testing' }
  | { kind: 'success'; latencyMs: number; model: DeepSeekModel; viaLocalProxy: boolean }
  | { kind: 'error'; message: string };

const MODEL_OPTIONS = [
  { value: 'deepseek-chat', label: 'deepseek-chat · 快速精准' },
  { value: 'deepseek-reasoner', label: 'deepseek-reasoner · 深度推理' },
] as const;

export interface DeepSeekSettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeepSeekSettingsDialog({
  open,
  onOpenChange,
}: DeepSeekSettingsDialogProps) {
  const { localProxyReady, usingEnvFallback, saveConfig } = useDeepSeekConfig();

  const [draft, setDraft] = React.useState<DeepSeekConfig>(() => loadDeepSeekConfig());
  const [showKey, setShowKey] = React.useState(false);
  const [testState, setTestState] = React.useState<TestState>({ kind: 'idle' });
  const testAbortRef = React.useRef<AbortController | null>(null);

  // Sync draft state whenever dialog opens; abort any pending test when closing
  React.useEffect(() => {
    if (open) {
      setDraft(loadDeepSeekConfig());
      setShowKey(false);
      setTestState({ kind: 'idle' });
    } else {
      testAbortRef.current?.abort();
      testAbortRef.current = null;
    }
  }, [open]);

  React.useEffect(() => {
    return () => {
      testAbortRef.current?.abort();
    };
  }, []);

  const hasBrowserKey = draft.apiKey.trim().length > 0;
  const readyViaLocalProxy = localProxyReady && !hasBrowserKey;
  const isPromptModified =
    draft.explainPrompt.trim() !== DEFAULT_EXPLAIN_PROMPT.trim() ||
    draft.translatePrompt.trim() !== DEFAULT_TRANSLATE_PROMPT.trim() ||
    normalizeDeepSeekBaseUrl(draft.baseUrl) !== DEFAULT_DEEPSEEK_BASE_URL;

  const handleTestConnection = async () => {
    testAbortRef.current?.abort();
    const controller = new AbortController();
    testAbortRef.current = controller;
    setTestState({ kind: 'testing' });

    try {
      const result = await testDeepSeekConnection(draft, controller.signal);
      setTestState({
        kind: 'success',
        latencyMs: result.latencyMs,
        model: result.model,
        viaLocalProxy: result.viaLocalProxy,
      });
    } catch (err) {
      if (err instanceof DeepSeekApiError && err.code === 'ABORTED') {
        setTestState({ kind: 'idle' });
        return;
      }
      const message =
        err instanceof Error ? err.message : '连接测试失败，请检查密钥与网络状态。';
      setTestState({ kind: 'error', message });
    } finally {
      if (testAbortRef.current === controller) {
        testAbortRef.current = null;
      }
    }
  };

  const handleRestoreDefaults = () => {
    setDraft((prev) => ({
      ...prev,
      baseUrl: DEFAULT_DEEPSEEK_BASE_URL,
      explainPrompt: DEFAULT_EXPLAIN_PROMPT,
      translatePrompt: DEFAULT_TRANSLATE_PROMPT,
    }));
    setTestState({ kind: 'idle' });
    toast.success('已恢复默认提示词与官方接口地址');
  };

  const handleSave = (event?: React.FormEvent) => {
    event?.preventDefault();
    const saved = saveConfig({
      apiKey: draft.apiKey.trim(),
      baseUrl: normalizeDeepSeekBaseUrl(draft.baseUrl),
      model: draft.model,
      explainPrompt: draft.explainPrompt,
      translatePrompt: draft.translatePrompt,
      temperature: draft.temperature,
    });

    const modelTag = saved.model === 'deepseek-reasoner' ? 'DeepSeek-R1' : 'DeepSeek-V3';
    toast.success('DeepSeek 配置已保存', {
      description:
        saved.apiKey.trim().length > 0
          ? `当前模型：${modelTag}（浏览器本地密钥）`
          : localProxyReady
            ? `当前模型：${modelTag}（本地安全代理托管）`
            : `当前模型：${modelTag}（暂未填写 API Key）`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(next) => onOpenChange(next)}>
      <DialogContent className="w-[min(580px,calc(100%-2rem))] gap-0 p-0!">
        <form onSubmit={handleSave} className="flex max-h-[calc(100dvh-2rem)] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Sparkles className="size-4 shrink-0 text-foreground" aria-hidden="true" />
                <DialogTitle className="text-base">DeepSeek 划词 AI 配置</DialogTitle>
                {hasBrowserKey ? (
                  <StatusBadge
                    variant="accent"
                    className="gap-1.5 text-[11px] text-(--qi-success)"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-(--qi-success)"
                    />
                    <span>已配置密钥</span>
                  </StatusBadge>
                ) : readyViaLocalProxy ? (
                  <StatusBadge
                    variant="accent"
                    className="gap-1.5 text-[11px] text-(--qi-success)"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-(--qi-success)"
                    />
                    <span>本地代理已就绪</span>
                  </StatusBadge>
                ) : (
                  <StatusBadge variant="secondary" className="text-[11px]">
                    未配置密钥
                  </StatusBadge>
                )}
              </div>
              <DialogDescription className="mt-1! text-[13px]">
                配置页面划词「AI 解释」与「翻译英文」所使用的 DeepSeek 模型与接口参数。
              </DialogDescription>
            </div>
            <DialogClose
              variant="quiet"
              aria-label="关闭配置弹窗"
              className="h-8! w-8! px-0!"
            >
              <X className="size-4" aria-hidden="true" />
            </DialogClose>
          </div>

          {/* Scrollable Body */}
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {/* Local proxy ready banner */}
            {readyViaLocalProxy && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-(--qi-wash) px-3.5 py-3 text-[12.5px] leading-relaxed text-(--qi-ink-2) ring-1 ring-inset ring-(--qi-success)/30">
                <CircleCheck
                  className="mt-0.5 size-4 shrink-0 text-(--qi-success)"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <span className="font-medium text-foreground">
                    本地服务已自动托管 DeepSeek 密钥（开箱即用，未写入公开代码）
                  </span>
                  <span className="text-(--qi-ink-3)">
                    ；线上公开版可在此填写浏览器本地密钥，或填写个人密钥覆盖默认代理。
                  </span>
                </div>
              </div>
            )}

            {/* API Key Input */}
            <Field>
              <div className="flex items-center justify-between gap-2">
                <FieldLabel htmlFor="deepseek-api-key">DeepSeek API Key</FieldLabel>
                <a
                  href="https://platform.deepseek.com/api_keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>获取 API Key</span>
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              </div>
              <div className="relative flex items-center">
                <Input
                  id="deepseek-api-key"
                  type={showKey ? 'text' : 'password'}
                  autoComplete="off"
                  spellCheck={false}
                  value={draft.apiKey}
                  onChange={(e) => {
                    const value = e.target.value;
                    setDraft((prev) => ({ ...prev, apiKey: value }));
                    if (testState.kind !== 'idle') setTestState({ kind: 'idle' });
                  }}
                  placeholder={
                    readyViaLocalProxy
                      ? '留空即自动使用本地安全代理，或输入 sk-... 覆盖'
                      : 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'
                  }
                  className="pr-11 font-mono text-[13.5px]"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((prev) => !prev)}
                  aria-label={showKey ? '隐藏 API Key' : '显示 API Key'}
                  className="absolute right-2 inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-(--qi-wash-strong) hover:text-foreground"
                >
                  {showKey ? (
                    <EyeOff className="size-4" aria-hidden="true" />
                  ) : (
                    <Eye className="size-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <StatusBadge variant="secondary" className="gap-1.5 text-[11.5px] font-normal">
                  <Lock className="size-3 shrink-0" aria-hidden="true" />
                  <span>密钥仅保存在当前浏览器本地，不会上传到任何第三方服务器</span>
                </StatusBadge>
                {usingEnvFallback && (
                  <FieldDescription>当前已读取环境变量默认密钥，可在此输入个人密钥覆盖。</FieldDescription>
                )}
              </div>
            </Field>

            {/* Model Switcher */}
            <Field>
              <FieldLabel>推理模型</FieldLabel>
              <Tabs<DeepSeekModel>
                aria-label="选择 DeepSeek 模型"
                size="md"
                value={draft.model}
                onValueChange={(next) => {
                  setDraft((prev) => ({ ...prev, model: next }));
                  if (testState.kind !== 'idle') setTestState({ kind: 'idle' });
                }}
                className="grid w-full grid-cols-1 sm:grid-cols-2"
                options={MODEL_OPTIONS}
              />
              <FieldDescription>
                {draft.model === 'deepseek-chat'
                  ? 'DeepSeek-V3 对话模型：响应迅速、数学与术语准确，最适合日常划词速查与英译（推荐）。'
                  : 'DeepSeek-R1 深度推理模型：输出完整思维链（自动忽略 temperature 参数），适合复杂证明与公式推导。'}
              </FieldDescription>
            </Field>

            {/* Live Connection Test Banner */}
            {testState.kind !== 'idle' && (
              <div
                role="status"
                aria-live="polite"
                className={
                  testState.kind === 'error'
                    ? 'flex items-start gap-2.5 rounded-2xl bg-(--qi-wash) px-3.5 py-3 text-[13px] leading-relaxed text-(--qi-danger) ring-1 ring-inset ring-(--qi-danger)/30'
                    : testState.kind === 'success'
                      ? 'flex items-center gap-2.5 rounded-2xl bg-(--qi-wash) px-3.5 py-3 text-[13px] text-(--qi-success) ring-1 ring-inset ring-(--qi-success)/30'
                      : 'flex items-center gap-2.5 rounded-2xl bg-(--qi-wash) px-3.5 py-3 text-[13px] text-muted-foreground ring-1 ring-inset ring-border'
                }
              >
                {testState.kind === 'testing' && (
                  <>
                    <LoaderCircle className="size-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>正在向 DeepSeek 发送轻量连通性测试请求…</span>
                  </>
                )}
                {testState.kind === 'success' && (
                  <>
                    <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      连接成功{testState.viaLocalProxy ? '（本地安全代理）' : ''} · 延迟{' '}
                      <strong className="font-mono font-semibold">
                        {testState.latencyMs} ms
                      </strong>{' '}
                      · {testState.model}
                    </span>
                  </>
                )}
                {testState.kind === 'error' && (
                  <>
                    <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{testState.message}</span>
                  </>
                )}
              </div>
            )}

            {/* Collapsible Advanced Settings */}
            <Accordion variant="tiles" tempo="quick" className="w-full">
              <AccordionItem value="advanced" className="px-4!">
                <AccordionTrigger className="py-3! text-[13.5px]! font-semibold">
                  高级设置：默认提示词 &amp; API 代理地址
                </AccordionTrigger>
                <AccordionContent className="pb-4!">
                  <div className="flex flex-col gap-4 pt-1">
                    <Field>
                      <FieldLabel htmlFor="deepseek-base-url">API Base URL</FieldLabel>
                      <Input
                        id="deepseek-base-url"
                        type="url"
                        value={draft.baseUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, baseUrl: e.target.value }))
                        }
                        placeholder={DEFAULT_DEEPSEEK_BASE_URL}
                        className="font-mono text-[13px]"
                      />
                      <FieldDescription>
                        默认直连 <code className="font-mono">{DEFAULT_DEEPSEEK_BASE_URL}</code>
                        ；仅在使用浏览器本地密钥时生效，可填写 OpenAI 兼容代理根地址。
                      </FieldDescription>
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="deepseek-explain-prompt">
                        划词「AI 解释」系统提示词
                      </FieldLabel>
                      <Textarea
                        id="deepseek-explain-prompt"
                        rows={5}
                        value={draft.explainPrompt}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, explainPrompt: e.target.value }))
                        }
                        className="text-[13px]! leading-[1.6]!"
                      />
                    </Field>

                    <Field>
                      <FieldLabel htmlFor="deepseek-translate-prompt">
                        划词「翻译英文」系统提示词
                      </FieldLabel>
                      <Textarea
                        id="deepseek-translate-prompt"
                        rows={5}
                        value={draft.translatePrompt}
                        onChange={(e) =>
                          setDraft((prev) => ({ ...prev, translatePrompt: e.target.value }))
                        }
                        className="text-[13px]! leading-[1.6]!"
                      />
                    </Field>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs text-muted-foreground">
                        {isPromptModified ? '已自定义高级参数' : '当前使用课程精调默认提示词'}
                      </span>
                      <Button
                        size="sm"
                        material="clear"
                        pull={false}
                        icon={<RotateCw className="size-3.5" aria-hidden="true" />}
                        iconPosition="start"
                        onClick={handleRestoreDefaults}
                      >
                        恢复默认提示词
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          {/* Footer: strictly one height per row (md = 40px) and >= 8px gap */}
          <DialogFooter className="mt-0! flex-row! flex-wrap items-center justify-between! gap-2 border-t border-border px-6 py-4">
            <Button
              size="md"
              material="clear"
              pull={false}
              disabled={testState.kind === 'testing'}
              onClick={() => void handleTestConnection()}
              icon={
                testState.kind === 'testing' ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Zap className="size-4" aria-hidden="true" />
                )
              }
              iconPosition="start"
            >
              {testState.kind === 'testing' ? '测试中…' : '测试连接'}
            </Button>

            <div className="flex items-center gap-2">
              <DialogClose variant="quiet">取消</DialogClose>
              <Button
                type="submit"
                size="md"
                material="tinted"
                pull={false}
                className="bg-(--qi-accent) text-(--qi-on-accent)"
                icon={<Check className="size-4" aria-hidden="true" />}
                iconPosition="start"
              >
                保存配置
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
