import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ModuleHeader, Panel, VulnNote, FixNote } from "@/components/demo-ui";
import { Upload as UploadIcon } from "lucide-react";

export const Route = createFileRoute("/app/upload")({
  head: () => ({ meta: [{ title: "File Upload — Security Demo" }] }),
  component: UploadPage,
});

const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const MAX = 5 * 1024 * 1024;

function UploadPage() {
  const [logs, setLogs] = useState<{ name: string; ok: boolean; reason: string }[]>([]);

  const validate = (f: File) => {
    if (f.size > MAX) return { ok: false, reason: `rejected: size ${(f.size / 1024 / 1024).toFixed(1)}MB > 5MB` };
    if (!ALLOWED.includes(f.type)) return { ok: false, reason: `rejected: MIME "${f.type}" not whitelisted` };
    if (!/\.(png|jpe?g|webp|gif)$/i.test(f.name)) return { ok: false, reason: "rejected: extension mismatch" };
    return { ok: true, reason: `accepted → stored as ${crypto.randomUUID().slice(0, 8)}.${f.name.split(".").pop()} (outside webroot)` };
  };

  return (
    <>
      <ModuleHeader
        title="File Upload"
        subtitle="Unrestricted upload endpoints are a direct path to remote code execution. Validate type, size, and storage location."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="upload.handler">
          <label className="block border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary transition">
            <UploadIcon className="w-8 h-8 text-primary mx-auto mb-2" />
            <div className="mono text-xs text-muted-foreground">drop files or click to select</div>
            <div className="mono text-[10px] text-muted-foreground mt-1">png · jpg · webp · gif &nbsp;|&nbsp; max 5MB</div>
            <input
              type="file"
              className="hidden"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files ?? []);
                setLogs((p) => [
                  ...files.map((f) => ({ name: f.name, ...validate(f) })),
                  ...p,
                ].slice(0, 8));
              }}
            />
          </label>

          <div className="mt-4 space-y-1 mono text-xs">
            {logs.length === 0 && <div className="text-muted-foreground">// upload log empty</div>}
            {logs.map((l, i) => (
              <div key={i} className={l.ok ? "text-primary" : "text-critical"}>
                {l.ok ? "✓" : "✗"} {l.name} — {l.reason}
              </div>
            ))}
          </div>
        </Panel>

        <div className="space-y-4">
          <VulnNote title="Unrestricted upload → RCE">
            Accepting <code>shell.php</code> in a web-served directory lets attackers visit the URL and execute commands.
          </VulnNote>
          <FixNote title="Defense in depth">
            Whitelist MIME + magic bytes (not just extension), re-encode images via sharp/Pillow, randomize filenames, store outside webroot, serve via separate CDN domain, scan with ClamAV.
          </FixNote>
          <VulnNote title="Path traversal">
            Filenames like <code>../../etc/passwd</code> can escape the upload dir. Strip path components and generate server-side names.
          </VulnNote>
        </div>
      </div>
    </>
  );
}
