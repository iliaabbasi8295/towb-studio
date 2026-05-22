import { Link, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, FileText, PlusCircle, ListTodo } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/posts", label: "All Posts", icon: FileText },
  { to: "/posts/new", label: "Create Post", icon: PlusCircle },
  { to: "/tasks", label: "Daily Tasks", icon: ListTodo },
] as const;

export function AppLayout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
          <div className="px-6 py-6">
            <Link to="/" className="flex items-center gap-2">
              <div
                className="h-8 w-8 rounded-lg"
                style={{ background: "var(--gradient-primary)" }}
              />
              <div>
                <div className="text-sm font-semibold tracking-tight">TOWB</div>
                <div className="text-[11px] text-muted-foreground -mt-0.5">
                  Content Studio
                </div>
              </div>
            </Link>
          </div>
          <nav className="flex-1 px-3 space-y-1">
            {NAV.map((item) => {
              const active =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname === item.to ||
                    (item.to !== "/posts/new" && location.pathname.startsWith(item.to));
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    active
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 text-[11px] text-muted-foreground">
            v1.0 · Internal MVP
          </div>
        </aside>

        {/* Mobile top nav */}
        <div className="md:hidden fixed top-0 inset-x-0 z-40 border-b border-border bg-background/80 backdrop-blur">
          <div className="flex items-center justify-between px-4 h-14">
            <Link to="/" className="flex items-center gap-2">
              <div
                className="h-7 w-7 rounded-md"
                style={{ background: "var(--gradient-primary)" }}
              />
              <span className="text-sm font-semibold">TOWB</span>
            </Link>
            <nav className="flex items-center gap-1">
              {NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.to === "/"
                    ? location.pathname === "/"
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={cn(
                      "p-2 rounded-md",
                      active ? "bg-accent text-foreground" : "text-muted-foreground",
                    )}
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <main className="flex-1 min-w-0 pt-14 md:pt-0">
          <div className="mx-auto max-w-6xl px-5 md:px-10 py-8 md:py-10">{children}</div>
        </main>
      </div>
    </div>
  );
}
