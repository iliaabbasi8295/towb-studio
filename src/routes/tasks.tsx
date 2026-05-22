import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/AppLayout";
import { DailyTasksCard } from "@/components/DailyTasksCard";

export const Route = createFileRoute("/tasks")({
  head: () => ({
    meta: [
      { title: "Daily Tasks — TOWB Content Studio" },
      { name: "description", content: "Manage your team's recurring daily tasks." },
    ],
  }),
  component: TasksPage,
});

function TasksPage() {
  return (
    <AppLayout>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Daily tasks</h1>
        <p className="text-muted-foreground mt-1.5 text-sm">
          Recurring tasks that reset every day.
        </p>
      </header>
      <div className="max-w-2xl">
        <DailyTasksCard title="Recurring tasks" />
      </div>
    </AppLayout>
  );
}
