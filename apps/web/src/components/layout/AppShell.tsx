"use client";

import { BookOpen, Clock3, Database, History, Moon, Settings, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "聊天", icon: BookOpen },
  { label: "历史", icon: History },
  { label: "知识库", icon: Database },
  { label: "设置", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <main className="min-h-screen bg-paper text-ink transition-colors dark:bg-[#101010] dark:text-[#f5f5f0]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[248px_1fr]">
        <aside className="hidden border-r border-black/10 px-5 py-6 dark:border-white/10 lg:block">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black text-white dark:bg-white dark:text-black">
              <Clock3 size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold">Thinking Assistant</p>
              <p className="text-xs text-black/50 dark:text-white/50">思想决策助手</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-black/70 transition hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10"
                  type="button"
                >
                  <Icon size={17} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            aria-label="切换深色模式"
            className="mt-10 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10"
            type="button"
            onClick={() => setDark((value) => !value)}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </aside>

        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
