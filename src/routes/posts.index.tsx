import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { PostCard } from "@/components/PostCard";
import { usePosts } from "@/lib/store";
import { POST_TYPES, type PostType } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/posts/")({
  head: () => ({
    meta: [
      { title: "All Posts — TOWB Content Studio" },
      { name: "description", content: "Browse, search and filter all content posts." },
    ],
  }),
  component: PostsList,
});

function PostsList() {
  const { posts } = usePosts();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<PostType | "all">("all");

  const filtered = useMemo(() => {
    return posts
      .filter((p) => (filter === "all" ? true : p.type === filter))
      .filter((p) =>
        query.trim() ? p.title.toLowerCase().includes(query.toLowerCase()) : true,
      )
      .sort((a, b) => (a.publishDate < b.publishDate ? 1 : -1));
  }, [posts, filter, query]);

  return (
    <AppLayout>
      <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">All posts</h1>
          <p className="text-muted-foreground mt-1.5 text-sm">
            {posts.length} total · {filtered.length} shown
          </p>
        </div>
        <Link to="/posts/new">
          <Button style={{ background: "var(--gradient-primary)" }}>
            <Plus className="h-4 w-4 mr-1.5" /> New post
          </Button>
        </Link>
      </header>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts..."
            className="pl-9 bg-muted/40"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            All
          </FilterChip>
          {POST_TYPES.map((t) => (
            <FilterChip
              key={t.id}
              active={filter === t.id}
              onClick={() => setFilter(t.id)}
            >
              {t.label}
            </FilterChip>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card/40 p-12 text-center">
          <p className="text-sm text-muted-foreground">No posts match your filters.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "px-3 py-2 text-xs rounded-lg border transition-all",
        active
          ? "border-primary/60 bg-primary/15 text-foreground"
          : "border-border bg-muted/30 text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
