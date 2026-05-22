import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ALL_PLATFORMS,
  POST_TYPES,
  getPostTypeDef,
  type Platform,
  type Post,
  type PostType,
  todayKey,
} from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlatformIcon, platformLabel } from "@/components/PlatformIcon";
import { Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Mode = { kind: "create" } | { kind: "edit"; post: Post };

export function PostForm({
  mode,
  onSubmit,
  onDelete,
}: {
  mode: Mode;
  onSubmit: (post: Post) => void;
  onDelete?: () => void;
}) {
  const navigate = useNavigate();
  const initial: Post =
    mode.kind === "edit"
      ? mode.post
      : {
          id: crypto.randomUUID(),
          title: "",
          type: "reels",
          publishDate: todayKey(),
          currentStage: getPostTypeDef("reels").stages[0],
          googleDriveLink: "",
          notes: "",
          platforms: {},
          createdAt: Date.now(),
        };

  const [post, setPost] = useState<Post>(initial);
  const def = getPostTypeDef(post.type);

  const setType = (type: PostType) => {
    const newDef = getPostTypeDef(type);
    setPost((p) => ({
      ...p,
      type,
      currentStage: newDef.stages.includes(p.currentStage)
        ? p.currentStage
        : newDef.stages[0],
    }));
  };

  const togglePlatform = (id: Platform) => {
    setPost((p) => {
      const next = { ...p.platforms };
      if (next[id]) delete next[id];
      else next[id] = { isPublished: false, postUrl: "" };
      return { ...p, platforms: next };
    });
  };

  const updatePlatform = (id: Platform, patch: Partial<{ isPublished: boolean; postUrl: string }>) => {
    setPost((p) => ({
      ...p,
      platforms: { ...p.platforms, [id]: { ...p.platforms[id]!, ...patch } },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!post.title.trim()) return;
    onSubmit(post);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-5">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Basics
        </h2>

        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={post.title}
            onChange={(e) => setPost({ ...post, title: e.target.value })}
            placeholder="e.g. Remittance fees explained"
            required
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <Label>Post type</Label>
            <div className="grid grid-cols-2 gap-2">
              {POST_TYPES.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={cn(
                    "rounded-lg border px-3 py-2 text-sm text-left transition-all",
                    post.type === t.id
                      ? "border-primary/60 bg-primary/10 text-foreground"
                      : "border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:border-border",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Publish date</Label>
            <Input
              id="date"
              type="date"
              value={post.publishDate}
              onChange={(e) => setPost({ ...post, publishDate: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="drive">Google Drive link</Label>
          <Input
            id="drive"
            type="url"
            value={post.googleDriveLink}
            onChange={(e) => setPost({ ...post, googleDriveLink: e.target.value })}
            placeholder="https://drive.google.com/..."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={post.notes}
            onChange={(e) => setPost({ ...post, notes: e.target.value })}
            rows={3}
            placeholder="Optional context for the team..."
          />
        </div>
      </section>

      {/* Workflow */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-5">
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Workflow stage
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Stages for {def.label.toLowerCase()}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {def.stages.map((stage, i) => {
            const active = stage === post.currentStage;
            return (
              <button
                type="button"
                key={stage}
                onClick={() => setPost({ ...post, currentStage: stage })}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs border transition-all capitalize",
                  active
                    ? "border-transparent text-white"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
                style={active ? { background: "var(--gradient-primary)" } : undefined}
              >
                <span className="opacity-60 mr-1.5 tabular-nums">{i + 1}</span>
                {stage}
              </button>
            );
          })}
        </div>
      </section>

      {/* Platforms */}
      <section className="rounded-xl border border-border bg-card p-6 space-y-5">
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Platforms
          </h2>
          <p className="text-xs text-muted-foreground mt-1">
            Select where this post will be published.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ALL_PLATFORMS.map((p) => {
            const selected = Boolean(post.platforms[p.id]);
            return (
              <button
                type="button"
                key={p.id}
                onClick={() => togglePlatform(p.id)}
                className={cn(
                  "flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-all",
                  selected
                    ? "border-primary/60 bg-primary/10 text-foreground"
                    : "border-border bg-muted/40 text-muted-foreground hover:text-foreground",
                )}
              >
                <PlatformIcon platform={p.id} className="h-4 w-4" />
                {p.label}
              </button>
            );
          })}
        </div>

        {Object.keys(post.platforms).length > 0 && (
          <div className="space-y-3 pt-2">
            {(Object.keys(post.platforms) as Platform[]).map((id) => {
              const data = post.platforms[id]!;
              return (
                <div
                  key={id}
                  className="rounded-lg border border-border bg-muted/30 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <PlatformIcon platform={id} className="h-4 w-4" />
                      {platformLabel(id)}
                    </div>
                    <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
                      <input
                        type="checkbox"
                        className="accent-primary"
                        checked={data.isPublished}
                        onChange={(e) =>
                          updatePlatform(id, { isPublished: e.target.checked })
                        }
                      />
                      Published
                    </label>
                  </div>
                  <Input
                    type="url"
                    placeholder="Public URL (after publishing)"
                    value={data.postUrl}
                    onChange={(e) => updatePlatform(id, { postUrl: e.target.value })}
                  />
                </div>
              );
            })}
          </div>
        )}
      </section>

      <div className="flex items-center justify-between gap-3">
        <div>
          {mode.kind === "edit" && onDelete && (
            <Button
              type="button"
              variant="ghost"
              onClick={onDelete}
              className="text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button type="button" variant="ghost" onClick={() => navigate({ to: "/posts" })}>
            Cancel
          </Button>
          <Button type="submit" style={{ background: "var(--gradient-primary)" }}>
            {mode.kind === "edit" ? "Save changes" : "Create post"}
          </Button>
        </div>
      </div>
    </form>
  );
}
