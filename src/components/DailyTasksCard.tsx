import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useTasks } from "@/lib/store";
import { todayKey } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DailyTasksCard({ title = "Daily tasks" }: { title?: string }) {
  const { tasks, addTask, deleteTask, toggleTask, isComplete } = useTasks();
  const [draft, setDraft] = useState("");
  const today = todayKey();

  const completed = tasks.filter((t) => isComplete(t.id, today)).length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const v = draft.trim();
    if (!v) return;
    addTask(v);
    setDraft("");
  };

  return (
    <div
      className="rounded-xl border border-border bg-card p-6"
      style={{ boxShadow: "var(--shadow-elegant)" }}
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Resets every day · {completed}/{tasks.length} done today
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="flex gap-2 mb-4">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add a recurring task..."
          className="bg-muted/40"
        />
        <Button type="submit" size="icon" style={{ background: "var(--gradient-primary)" }}>
          <Plus className="h-4 w-4" />
        </Button>
      </form>

      {tasks.length === 0 ? (
        <div className="text-center py-8 text-sm text-muted-foreground">
          No recurring tasks yet.
        </div>
      ) : (
        <ul className="space-y-1.5">
          {tasks.map((t) => {
            const done = isComplete(t.id, today);
            return (
              <li
                key={t.id}
                className={cn(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all",
                  "hover:bg-muted/50",
                  done && "opacity-60",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleTask(t.id, today)}
                  className={cn(
                    "h-5 w-5 rounded-md border flex items-center justify-center transition-all shrink-0",
                    done
                      ? "border-transparent text-white"
                      : "border-border hover:border-primary",
                  )}
                  style={done ? { background: "var(--gradient-primary)" } : undefined}
                  aria-label={done ? "Mark incomplete" : "Mark complete"}
                >
                  {done && (
                    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 8.5 6.5 12 13 4.5" />
                    </svg>
                  )}
                </button>
                <span
                  className={cn(
                    "flex-1 text-sm",
                    done && "line-through text-muted-foreground",
                  )}
                >
                  {t.title}
                </span>
                <button
                  type="button"
                  onClick={() => deleteTask(t.id)}
                  className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-all p-1"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
