import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ModuleHeader, Panel, VulnNote, FixNote } from "@/components/demo-ui";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "User Dashboard — Security Demo" }] }),
  component: DashboardPage,
});

function escape(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function DashboardPage() {
  const [bio, setBio] = useState("<script>alert('XSS')</script>");
  const [mode, setMode] = useState<"vuln" | "safe">("safe");

  return (
    <>
      <ModuleHeader
        title="User Dashboard"
        subtitle="The dashboard renders user-supplied content. Without escaping, every viewer's browser becomes the attacker's puppet."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="profile.bio (live preview)">
          <div className="flex gap-2 mb-3">
            <button
              onClick={() => setMode("vuln")}
              className={`mono text-xs px-3 py-1.5 rounded ${mode === "vuln" ? "bg-critical text-white" : "bg-secondary"}`}
            >
              vulnerable
            </button>
            <button
              onClick={() => setMode("safe")}
              className={`mono text-xs px-3 py-1.5 rounded ${mode === "safe" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
            >
              safe (escaped)
            </button>
          </div>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={4}
            className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm font-mono focus:outline-none focus:border-primary"
          />
          <div className="mt-4 border border-border rounded-md p-4 bg-background min-h-20">
            <div className="mono text-[10px] text-muted-foreground mb-2">RENDERED:</div>
            {mode === "vuln" ? (
              <div dangerouslySetInnerHTML={{ __html: bio }} />
            ) : (
              <div dangerouslySetInnerHTML={{ __html: escape(bio) }} />
            )}
          </div>
        </Panel>

        <div className="space-y-4">
          <VulnNote title="Stored XSS">
            <code className="mono text-xs block bg-background/50 p-2 rounded mt-1">
              {`<div dangerouslySetInnerHTML={{__html: bio}} />`}
            </code>
            Try <code>{`<img src=x onerror=alert(1)>`}</code> in vulnerable mode.
          </VulnNote>
          <FixNote title="Auto-escape + CSP">
            React auto-escapes <code>{`{bio}`}</code>. Add CSP header (no <code>unsafe-inline</code>), HttpOnly+Secure cookies. Sanitize allowed HTML with DOMPurify.
          </FixNote>
          <VulnNote title="Sensitive data exposure">
            Don't leak session tokens via <code>localStorage</code>, don't include PII in URLs, don't log full request bodies.
          </VulnNote>
        </div>
      </div>
    </>
  );
}
