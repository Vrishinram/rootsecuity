import { ReactNode } from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";

export function ModuleHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-8">
      <div className="mono text-xs text-primary mb-2">// MODULE</div>
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl">{subtitle}</p>
    </div>
  );
}

export function VulnNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-critical/40 bg-critical/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <AlertTriangle className="w-4 h-4 text-critical" />
        <span className="mono text-xs uppercase tracking-wider text-critical">Vulnerable: {title}</span>
      </div>
      <div className="text-sm text-foreground/85">{children}</div>
    </div>
  );
}

export function FixNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-primary/40 bg-primary/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <ShieldCheck className="w-4 h-4 text-primary" />
        <span className="mono text-xs uppercase tracking-wider text-primary">Mitigation: {title}</span>
      </div>
      <div className="text-sm text-foreground/85">{children}</div>
    </div>
  );
}

export function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="font-semibold mb-4 mono text-sm text-primary">› {title}</h2>
      {children}
    </section>
  );
}
