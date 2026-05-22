import { Link } from "@tanstack/react-router";
import { CalendarDays, ExternalLink } from "lucide-react";
import type { Post } from "@/lib/types";
import { getPostTypeDef } from "@/lib/types";
import { StageProgress } from "./StageProgress";
import { PlatformIcon } from "./PlatformIcon";

export function PostCard({ post }: { post: Post }) {
  const def = getPostTypeDef(post.type);
  const platforms = Object.keys(post.platforms) as (keyof typeof post.platforms)[];
  const publishedCount = platforms.filter((p) => post.platforms[p]?.isPublished).length;

  return (
    <Link
      to="/posts/$postId"
      params={{ postId: post.id }}
      className="group block rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40 hover:bg-surface-elevated"
      style={{ boxShadow: "var(--shadow-elegant)" }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {def.label}
            </span>
            <span className="text-muted-foreground/40">·</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
              <CalendarDays className="h-3 w-3" />
              {post.publishDate}
            </span>
          </div>
          <h3 className="font-medium text-base leading-snug truncate group-hover:text-primary transition-colors">
            {post.title}
          </h3>
        </div>
        {post.googleDriveLink && (
          <a
            href={post.googleDriveLink}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-muted-foreground hover:text-foreground p-1"
            aria-label="Open Drive link"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>

      <StageProgress type={post.type} currentStage={post.currentStage} compact />

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {platforms.length === 0 && (
            <span className="text-xs text-muted-foreground">No platforms</span>
          )}
          {platforms.map((p) => (
            <div
              key={p}
              className={`h-7 w-7 rounded-md flex items-center justify-center border ${
                post.platforms[p]?.isPublished
                  ? "border-success/40 bg-success/10 text-success"
                  : "border-border bg-muted text-muted-foreground"
              }`}
              title={p}
            >
              <PlatformIcon platform={p as never} className="h-3.5 w-3.5" />
            </div>
          ))}
        </div>
        {platforms.length > 0 && (
          <span className="text-[11px] text-muted-foreground tabular-nums">
            {publishedCount}/{platforms.length} live
          </span>
        )}
      </div>
    </Link>
  );
}
