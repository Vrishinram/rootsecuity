import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ModuleHeader, Panel, VulnNote, FixNote } from "@/components/demo-ui";
import { Trash2, UserCog } from "lucide-react";

export const Route = createFileRoute("/app/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — Security Demo" }] }),
  component: AdminPage,
});

const initialUsers = [
  { id: 1, name: "alice@startup.io", role: "user" },
  { id: 2, name: "bob@startup.io", role: "user" },
  { id: 3, name: "carol@startup.io", role: "admin" },
  { id: 4, name: "dave@startup.io", role: "user" },
];

function AdminPage() {
  const [users, setUsers] = useState(initialUsers);
  const [token] = useState(() => crypto.randomUUID().slice(0, 24));
  const [audit, setAudit] = useState<string[]>([]);

  const del = (id: number) => {
    const u = users.find((x) => x.id === id);
    setUsers((p) => p.filter((x) => x.id !== id));
    setAudit((a) => [
      `[${new Date().toISOString().slice(11, 19)}] DELETE user=${u?.name} csrf_token=${token.slice(0, 8)}… ✓ verified`,
      ...a,
    ].slice(0, 6));
  };

  return (
    <>
      <ModuleHeader
        title="Admin Panel"
        subtitle="Highest privilege, biggest target. CSRF, RBAC bypasses, and missing audit logs turn one stolen admin session into a full breach."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="users.manage (RBAC: admin)">
          <div className="mono text-[10px] text-muted-foreground mb-3">
            csrf_token: <span className="text-primary">{token}</span>
          </div>
          <div className="border border-border rounded-md divide-y divide-border">
            {users.map((u) => (
              <div key={u.id} className="flex items-center justify-between px-3 py-2">
                <div className="flex items-center gap-2">
                  <UserCog className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm">{u.name}</span>
                  <span className={`mono text-[10px] px-1.5 py-0.5 rounded ${u.role === "admin" ? "bg-accent/20 text-accent" : "bg-secondary text-muted-foreground"}`}>
                    {u.role}
                  </span>
                </div>
                <button
                  onClick={() => del(u.id)}
                  disabled={u.role === "admin"}
                  className="p-1.5 rounded hover:bg-critical/10 text-critical disabled:opacity-30 disabled:cursor-not-allowed"
                  title={u.role === "admin" ? "cannot delete admin" : "delete user"}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {users.length === 0 && (
              <div className="px-3 py-6 text-center mono text-xs text-muted-foreground">// no users</div>
            )}
          </div>

          <div className="mt-4">
            <div className="mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">audit log</div>
            <div className="bg-background/50 border border-border rounded p-3 mono text-[10px] space-y-1 min-h-24">
              {audit.length === 0 ? (
                <div className="text-muted-foreground">// awaiting actions</div>
              ) : (
                audit.map((l, i) => <div key={i} className="text-primary">{l}</div>)
              )}
            </div>
          </div>
        </Panel>

        <div className="space-y-4">
          <VulnNote title="CSRF on admin actions">
            <code className="mono text-xs block bg-background/50 p-2 rounded mt-1">
              {`<img src="/admin/delete?id=42">`}
            </code>
            Admin's browser auto-attaches the session cookie — silent privilege abuse.
          </VulnNote>
          <VulnNote title="Broken access control">
            <code>/admin</code> reachable by any logged-in user if the role check happens client-side only.
          </VulnNote>
          <FixNote title="Tokens + SameSite + server RBAC">
            Anti-CSRF tokens (synchronizer pattern), <code>SameSite=Strict</code> cookies, verify Origin/Referer, RBAC enforced server-side on every endpoint, require re-auth + MFA for destructive actions, immutable audit log.
          </FixNote>
        </div>
      </div>
    </>
  );
}
