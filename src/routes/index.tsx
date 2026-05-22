import { createFileRoute, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { BackupControls } from "@/components/BackupControls";
import { DailyTasksCard } from "@/components/DailyTasksCard";
import { PostCard } from "@/components/PostCard";
import { usePosts } from "@/lib/store";
import { todayKey } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Plus, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — TOWB Content Studio" },
      { name: "description", content: "Today's content tasks and posts at a glance." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { posts } = usePosts();
  const today = todayKey();
  const todayPosts = posts.filter((p) => p.publishDate === today);

  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <AppLayout>
      <header className="mb-8">
        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
          {formattedDate}
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Good to see you.
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's what's happening across your content today.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <DailyTasksCard />
        </div>

        <section className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Today's posts</h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {todayPosts.length} scheduled for today
              </p>
            </div>
            <Link to="/posts/new">
              <Button size="sm" style={{ background: "var(--gradient-primary)" }}>
                <Plus className="h-4 w-4 mr-1.5" /> New post
              </Button>
            </Link>
          </div>

          {todayPosts.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-card/40 p-10 text-center">
              <p className="text-sm text-muted-foreground">
                Nothing scheduled for today.
              </p>
              <Link to="/posts" className="inline-flex items-center gap-1 text-sm text-primary mt-3 hover:underline">
                View all posts <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-3">
              {todayPosts.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="mt-8">
        <BackupControls />
      </div>
    </AppLayout>
  );
}
