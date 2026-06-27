"use client";

import { Check } from "lucide-react";
import { clsx } from "clsx";

const knowledgeBases = [
  { id: "kb_maoxuan", name: "毛选", status: "MVP" },
  { id: "kb_sunzi", name: "孙子兵法", status: "规划" },
  { id: "kb_lunyu", name: "论语", status: "规划" },
  { id: "kb_company", name: "企业知识", status: "规划" }
];

export function KnowledgeBaseSelector({
  selectedIds,
  onChange
}: {
  selectedIds: string[];
  onChange: (ids: string[]) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {knowledgeBases.map((item) => {
        const selected = selectedIds.includes(item.id);
        return (
          <button
            key={item.id}
            type="button"
            className={clsx(
              "flex min-h-12 items-center justify-between rounded-md border px-3 py-2 text-left transition",
              selected
                ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                : "border-black/10 bg-white/50 text-black/70 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10"
            )}
            onClick={() =>
              onChange(
                selected ? selectedIds.filter((id) => id !== item.id) : [...selectedIds, item.id]
              )
            }
          >
            <span>
              <span className="block text-sm font-medium">{item.name}</span>
              <span className="block text-xs opacity-60">{item.status}</span>
            </span>
            {selected ? <Check size={16} /> : null}
          </button>
        );
      })}
    </div>
  );
}
