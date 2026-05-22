import { getPostTypeDef, type PostType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function StageProgress({
  type,
  currentStage,
  compact = false,
}: {
  type: PostType;
  currentStage: string;
  compact?: boolean;
}) {
  const def = getPostTypeDef(type);
  const currentIdx = Math.max(0, def.stages.indexOf(currentStage));

  if (compact) {
    const pct = ((currentIdx + 1) / def.stages.length) * 100;
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground capitalize">{currentStage}</span>
          <span className="text-muted-foreground tabular-nums">
            {currentIdx + 1}/{def.stages.length}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${pct}%`, background: "var(--gradient-primary)" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {def.stages.map((stage, i) => {
        const done = i < currentIdx;
        const active = i === currentIdx;
        return (
          <div key={stage} className="flex items-center gap-2 shrink-0">
            <div
              className={cn(
                "flex items-center gap-2 rounded-full px-3 py-1.5 text-xs border transition-all",
                done && "bg-primary/15 border-primary/30 text-foreground",
                active && "border-primary text-foreground",
                !done && !active && "border-border text-muted-foreground",
              )}
              style={active ? { background: "var(--gradient-primary)", borderColor: "transparent", color: "white" } : undefined}
            >
              <span className="tabular-nums opacity-70">{i + 1}</span>
              <span className="capitalize">{stage}</span>
            </div>
            {i < def.stages.length - 1 && (
              <div className="h-px w-4 bg-border shrink-0" />
            )}
          </div>
        );
      })}
    </div>
  );
}
