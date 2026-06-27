"use client";

import { Copy, Download, RefreshCw, Send, Star } from "lucide-react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { useMemo, useState } from "react";
import { analyzeProblem, type AnalyzeResponse } from "@/lib/api";
import { KnowledgeBaseSelector } from "@/features/knowledge-base/KnowledgeBaseSelector";

const examples = ["老板总是否定我", "不知道是否应该创业", "团队成员总是不配合"];

export function ThinkingAssistant() {
  const [message, setMessage] = useState("");
  const [selectedKnowledgeBases, setSelectedKnowledgeBases] = useState(["kb_maoxuan"]);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = useMemo(() => message.trim().length > 1 && !loading, [loading, message]);

  async function submit() {
    if (!canSubmit) return;
    setLoading(true);
    setError("");

    try {
      const nextResult = await analyzeProblem(message.trim(), selectedKnowledgeBases);
      setResult(nextResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "请求失败");
    } finally {
      setLoading(false);
    }
  }

  async function copyAnswer() {
    if (!result) return;
    await navigator.clipboard.writeText(result.answer_markdown);
  }

  function downloadMarkdown() {
    if (!result) return;
    const blob = new Blob([result.answer_markdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `thinking-session-${result.session_id}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 md:px-8 lg:px-10">
      <header className="mb-8 flex items-center justify-between lg:hidden">
        <div>
          <p className="text-sm font-semibold">Thinking Assistant</p>
          <p className="text-xs text-black/50 dark:text-white/50">思想决策助手</p>
        </div>
      </header>

      <div className="grid flex-1 gap-6 xl:grid-cols-[1fr_360px]">
        <section className="flex min-h-[calc(100vh-48px)] min-w-0 flex-col">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold tracking-normal md:text-5xl">
              Thinking Assistant
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-black/55 dark:text-white/55 md:text-base">
              先理解问题，再分析矛盾，最后形成行动方案。
            </p>
          </div>

          <section className="mb-4 rounded-lg border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
            <h2 className="mb-3 text-sm font-semibold">知识库</h2>
            <KnowledgeBaseSelector
              selectedIds={selectedKnowledgeBases}
              onChange={setSelectedKnowledgeBases}
            />
          </section>

          {error ? (
            <div className="mt-4 rounded-md border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-200">
              {error}
            </div>
          ) : null}

          <article className="flex-1 rounded-lg border border-black/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5 md:p-7">
            {result ? (
              <>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-black/40 dark:text-white/40">
                      Session
                    </p>
                    <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                      {result.session_id}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      aria-label="复制回答"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                      type="button"
                      onClick={copyAnswer}
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      aria-label="收藏"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                      type="button"
                    >
                      <Star size={16} />
                    </button>
                    <button
                      aria-label="导出 Markdown"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                      type="button"
                      onClick={downloadMarkdown}
                    >
                      <Download size={16} />
                    </button>
                    <button
                      aria-label="重新生成"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
                      type="button"
                      onClick={submit}
                    >
                      <RefreshCw size={16} />
                    </button>
                  </div>
                </div>
                <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:tracking-normal prose-h2:text-xl prose-p:leading-7">
                  <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                    {result.answer_markdown}
                  </ReactMarkdown>
                </div>
              </>
            ) : null}
          </article>

          <div className="sticky bottom-0 mt-4 border-t border-black/10 bg-paper/90 py-4 backdrop-blur dark:border-white/10 dark:bg-[#101010]/90">
            <div className="rounded-lg border border-black/10 bg-white/80 p-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-white/5">
              <textarea
                className="min-h-28 w-full resize-none rounded-md border-0 bg-transparent p-3 text-base leading-7 outline-none placeholder:text-black/35 dark:placeholder:text-white/35"
                placeholder="输入一个真实问题..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 px-3 py-3 dark:border-white/10">
                <div className="flex flex-wrap gap-2">
                  {examples.map((example) => (
                    <button
                      key={example}
                      type="button"
                      className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-black/55 transition hover:bg-black/5 dark:border-white/10 dark:text-white/55 dark:hover:bg-white/10"
                      onClick={() => setMessage(example)}
                    >
                      {example}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  disabled={!canSubmit}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-black px-4 text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black dark:hover:bg-white/85"
                  onClick={submit}
                >
                  <Send size={16} />
                  {loading ? "分析中" : "开始分析"}
                </button>
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-lg border border-black/10 bg-white/60 p-4 dark:border-white/10 dark:bg-white/5">
            <h2 className="mb-3 text-sm font-semibold">引用来源</h2>
            {result?.references.length ? (
              <div className="space-y-3">
                {result.references.map((item) => (
                  <div
                    key={`${item.source}-${item.title}`}
                    className="rounded-md border border-black/10 p-3 dark:border-white/10"
                  >
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                      {item.source} · {item.author ?? "未知作者"}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-black/60 dark:text-white/60">
                      {item.relevance}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-black/45 dark:text-white/45">暂无引用。</p>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
