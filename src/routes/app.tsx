import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { ShieldAlert, FileDown } from "lucide-react";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

const nav = [
  { to: "/app/login", label: "Login & Registration" },
  { to: "/app/dashboard", label: "User Dashboard" },
  { to: "/app/upload", label: "File Upload" },
  { to: "/app/payment", label: "Payment" },
  { to: "/app/admin", label: "Admin Panel" },
];

function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border/60 backdrop-blur-md bg-background/70 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 mono text-sm shrink-0">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <span className="text-primary">root@audit</span>
            <span className="text-muted-foreground hidden sm:inline">:~$ ./demo</span>
          </Link>
          <a
            href="/Security_Assessment_Report.pdf"
            download
            className="inline-flex items-center gap-2 text-xs mono px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition shrink-0"
          >
            <FileDown className="w-3.5 h-3.5" /> report.pdf
          </a>
        </div>
        <nav className="max-w-6xl mx-auto px-6 pb-3 flex gap-1 overflow-x-auto">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "bg-primary text-primary-foreground" }}
              inactiveProps={{ className: "text-muted-foreground hover:text-foreground hover:bg-card" }}
              className="mono text-xs px-3 py-1.5 rounded-md whitespace-nowrap transition"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  );
}
