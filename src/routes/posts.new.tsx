import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { PostForm } from "@/components/PostForm";
import { usePosts } from "@/lib/store";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/posts/new")({
  head: () => ({
    meta: [
      { title: "Create Post — TOWB Content Studio" },
      { name: "description", content: "Create a new content post." },
    ],
  }),
  component: CreatePost,
});

function CreatePost() {
  const { createPost } = usePosts();
  const navigate = useNavigate();

  return (
    <AppLayout>
      <Link
        to="/posts"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="h-4 w-4" /> All posts
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Create post</h1>
      <PostForm
        mode={{ kind: "create" }}
        onSubmit={(post) => {
          createPost(post);
          navigate({ to: "/posts" });
        }}
      />
    </AppLayout>
  );
}
