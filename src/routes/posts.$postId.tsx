import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { PostForm } from "@/components/PostForm";
import { usePosts } from "@/lib/store";
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/posts/$postId")({
  head: () => ({
    meta: [
      { title: "Edit Post — TOWB Content Studio" },
      { name: "description", content: "Edit a content post." },
    ],
  }),
  component: EditPost,
  notFoundComponent: () => (
    <AppLayout>
      <div className="text-center py-20">
        <h1 className="text-2xl font-semibold">Post not found</h1>
        <Link to="/posts" className="text-primary text-sm mt-3 inline-block">
          Back to all posts
        </Link>
      </div>
    </AppLayout>
  ),
});

function EditPost() {
  const { postId } = Route.useParams();
  const { getPost, updatePost, deletePost } = usePosts();
  const navigate = useNavigate();
  const post = getPost(postId);

  if (!post) {
    return (
      <AppLayout>
        <div className="text-center py-20 text-muted-foreground">Loading...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <Link
        to="/posts"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
      >
        <ChevronLeft className="h-4 w-4" /> All posts
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight mb-8">Edit post</h1>
      <PostForm
        mode={{ kind: "edit", post }}
        onSubmit={(next) => {
          updatePost(post.id, next);
          navigate({ to: "/posts" });
        }}
        onDelete={() => {
          if (confirm("Delete this post? This cannot be undone.")) {
            deletePost(post.id);
            navigate({ to: "/posts" });
          }
        }}
      />
    </AppLayout>
  );
}
