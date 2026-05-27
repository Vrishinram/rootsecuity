import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ModuleHeader, Panel, VulnNote, FixNote } from "@/components/demo-ui";

export const Route = createFileRoute("/app/login")({
  head: () => ({ meta: [{ title: "Login & Registration — Security Demo" }] }),
  component: LoginPage,
});

function strength(pw: string) {
  let s = 0;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

function LoginPage() {
  const [pw, setPw] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const sc = strength(pw);
  const labels = ["Very weak", "Weak", "Fair", "Strong", "Excellent"];
  const colors = ["bg-critical", "bg-critical", "bg-high", "bg-medium", "bg-primary"];

  return (
    <>
      <ModuleHeader
        title="Login & Registration"
        subtitle="Authentication is the front door. Broken auth and weak password policies are the #1 cause of account takeover."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="register.form">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (sc < 3) return setMsg("✗ Password too weak — rejected.");
              setMsg("✓ Account created. MFA enrollment sent to " + email);
            }}
            className="space-y-4"
          >
            <div>
              <label className="mono text-xs text-muted-foreground">email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={255}
                className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mono text-xs text-muted-foreground">password (min 12 chars)</label>
              <input
                type="password"
                required
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
              />
              <div className="mt-2 flex gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className={`h-1 flex-1 rounded ${i < sc ? colors[sc] : "bg-border"}`} />
                ))}
              </div>
              <div className="mono text-[10px] text-muted-foreground mt-1">
                strength: {pw ? labels[sc] : "—"} {sc < 3 && pw && "· rejected"}
              </div>
            </div>
            <button className="w-full bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:opacity-90 mono">
              create_account()
            </button>
            {msg && <div className="mono text-xs">{msg}</div>}
          </form>
        </Panel>

        <div className="space-y-4">
          <VulnNote title="SQL Injection in login">
            <code className="mono text-xs block bg-background/50 p-2 rounded mt-1">
              "SELECT * FROM users WHERE email='" + email + "'"
            </code>
            Payload <code>' OR 1=1 --</code> bypasses auth entirely.
          </VulnNote>
          <VulnNote title="Weak password policy">
            Without min length + complexity + HaveIBeenPwned check, users pick "123456" and credential stuffing wins.
          </VulnNote>
          <FixNote title="Parameterized + bcrypt + MFA">
            Prepared statements, argon2/bcrypt (cost ≥ 12), rate-limit, lockout, mandatory MFA for admins, rotate session ID on login.
          </FixNote>
        </div>
      </div>
    </>
  );
}
