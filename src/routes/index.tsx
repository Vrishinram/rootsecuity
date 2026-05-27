import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ShieldAlert, Bug, Lock, Upload, Eye, Globe, KeyRound, FileDown, Terminal, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OWASP Security Assessment — Startup Web App" },
      { name: "description", content: "Vulnerability identification, risk analysis, and mitigation strategies for a startup web application based on OWASP Top 10." },
      { property: "og:title", content: "OWASP Security Assessment Report" },
      { property: "og:description", content: "Interactive security assessment covering SQLi, XSS, Broken Auth, File Upload, CSRF, and more." },
    ],
  }),
  component: Index,
});

type Sev = "Critical" | "High" | "Medium";
const sevClass: Record<Sev, string> = {
  Critical: "bg-critical/15 text-critical border-critical/40",
  High: "bg-high/15 text-high border-high/40",
  Medium: "bg-medium/15 text-medium border-medium/40",
};

const vulns: {
  icon: typeof Bug; name: string; severity: Sev; module: string;
  attack: string; impact: string; mitigation: string;
}[] = [
  { icon: Bug, name: "SQL Injection", severity: "Critical", module: "Login / Search",
    attack: "Crafted input like ' OR 1=1 -- is concatenated into raw SQL, bypassing auth or dumping the DB.",
    impact: "Full database compromise — credentials, payment data, PII. Possible RCE via xp_cmdshell.",
    mitigation: "Parameterized queries / ORM, least-privilege DB user, WAF, strict input validation." },
  { icon: Globe, name: "Cross-Site Scripting (XSS)", severity: "High", module: "Dashboard / Comments",
    attack: "User input rendered into HTML unescaped — <script>fetch('/steal?c='+document.cookie)</script> runs in every viewer.",
    impact: "Session hijack, account takeover, defacement, phishing overlays.",
    mitigation: "Context-aware output encoding, strict CSP (no unsafe-inline), HttpOnly+Secure cookies, DOMPurify." },
  { icon: Lock, name: "Broken Authentication", severity: "Critical", module: "Login / Session",
    attack: "Predictable session IDs, no rate-limiting, missing MFA, or JWTs signed with 'none'. Brute-force & token forgery.",
    impact: "Mass account takeover, financial fraud, admin compromise.",
    mitigation: "MFA, rate-limit + lockout, rotate session IDs post-login, bcrypt/argon2 cost ≥ 12, strong JWT keys." },
  { icon: Upload, name: "Insecure File Upload", severity: "High", module: "File Upload",
    attack: "Endpoint accepts any file in a web-accessible path. Attacker uploads shell.php and visits the URL.",
    impact: "Remote code execution, full server compromise, lateral movement.",
    mitigation: "Whitelist MIME + magic bytes, re-encode images, store outside webroot, ClamAV scan, random filenames." },
  { icon: Eye, name: "Sensitive Data Exposure", severity: "Critical", module: "Payments / DB",
    attack: "Cards, passwords, API keys stored in plaintext; HTTP traffic; verbose error stack traces.",
    impact: "PCI-DSS / GDPR fines, brand damage, mass fraud.",
    mitigation: "TLS 1.2+ with HSTS, AES-256 at rest, tokenize cards via Stripe, vault for secrets, disable debug in prod." },
  { icon: ShieldAlert, name: "CSRF", severity: "High", module: "Admin Panel",
    attack: "<img src='/admin/delete?id=42'> on a malicious page auto-attaches the admin's session cookie.",
    impact: "Unauthorized privilege changes, user deletion, fund transfers.",
    mitigation: "Anti-CSRF tokens, SameSite=Strict cookies, re-auth for sensitive ops, verify Origin/Referer." },
  { icon: KeyRound, name: "Weak Password Policy", severity: "Medium", module: "Registration",
    attack: "Users pick '123456'. No length, complexity, or breach check. Trivial to crack offline.",
    impact: "Credential stuffing success skyrockets; combined with no MFA = mass takeover.",
    mitigation: "Min 12 chars, HaveIBeenPwned check, passphrases, throttle logins, MFA mandatory for admins." },
];

const modules = [
  { label: "Login & Registration", to: "/app/login" as const },
  { label: "User Dashboard", to: "/app/dashboard" as const },
  { label: "File Upload", to: "/app/upload" as const },
  { label: "Payment Integration", to: "/app/payment" as const },
  { label: "Admin Panel", to: "/app/admin" as const },
];

function Index() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <header className="border-b border-border/60 backdrop-blur-md bg-background/70 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2 mono text-sm">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <span className="text-primary">root@security-audit</span>
            <span className="text-muted-foreground">:~$ ./scan</span>
          </div>
          <a
            href="/Security_Assessment_Report.pdf"
            download
            className="inline-flex items-center gap-2 text-xs mono px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition"
          >
            <FileDown className="w-3.5 h-3.5" /> report.pdf
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mono text-xs text-primary mb-4">// OWASP TOP 10 · INDIVIDUAL TASK</div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Security<br />
            <span className="text-primary">Assessment</span> Report
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
            A startup's web app combines login, dashboard, file uploads, payments, and admin —
            five attack surfaces. Here's what's likely broken, how attackers exploit it, and how to fix it.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {modules.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className="mono text-xs px-3 py-1.5 rounded-full border border-border bg-card/60 text-muted-foreground hover:border-primary hover:text-primary transition"
              >
                {m.label} →
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              to="/app/login"
              className="inline-flex items-center gap-2 mono text-sm px-5 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition"
            >
              launch_demo() →
            </Link>
          </div>
        </motion.div>

        {/* Stat strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {[
            { k: "7", v: "Vulnerabilities" },
            { k: "3", v: "Critical severity" },
            { k: "5", v: "Attack surfaces" },
            { k: "100%", v: "OWASP coverage" },
          ].map((s) => (
            <div key={s.v} className="bg-card p-6">
              <div className="mono text-3xl font-bold text-primary">{s.k}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Vulnerabilities */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-bold">
            <span className="mono text-primary">01 /</span> Findings
          </h2>
          <span className="mono text-xs text-muted-foreground">attack · impact · mitigation</span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {vulns.map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.article
                key={v.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-xl border border-border bg-card p-6 hover:border-primary/50 transition relative overflow-hidden"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/5 group-hover:bg-primary/10 transition" />
                <div className="flex items-start justify-between gap-4 mb-4 relative">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-md bg-secondary border border-border">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold leading-tight">{v.name}</h3>
                      <p className="mono text-xs text-muted-foreground mt-0.5">{v.module}</p>
                    </div>
                  </div>
                  <span className={`mono text-[10px] px-2 py-1 rounded border uppercase tracking-wider ${sevClass[v.severity]}`}>
                    {v.severity}
                  </span>
                </div>

                <dl className="space-y-3 text-sm relative">
                  <div>
                    <dt className="mono text-[10px] uppercase tracking-wider text-accent mb-1">› Attack</dt>
                    <dd className="text-foreground/85">{v.attack}</dd>
                  </div>
                  <div>
                    <dt className="mono text-[10px] uppercase tracking-wider text-critical mb-1">› Impact</dt>
                    <dd className="text-foreground/85">{v.impact}</dd>
                  </div>
                  <div>
                    <dt className="mono text-[10px] uppercase tracking-wider text-primary mb-1">› Mitigation</dt>
                    <dd className="text-foreground/85">{v.mitigation}</dd>
                  </div>
                </dl>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Bonus */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">
          <span className="mono text-primary">02 /</span> Bonus — Live Demos
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-2 border-b border-border flex items-center gap-2 bg-secondary/50">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="mono text-xs">xss_demo.py — Reflected XSS PoC</span>
            </div>
            <pre className="p-5 text-xs mono leading-relaxed overflow-x-auto text-foreground/90">
{`from flask import Flask, request
app = Flask(__name__)

@app.route('/hello')
def hello():
    name = request.args.get('name','guest')
    # ⚠ VULNERABLE: no escaping
    return f"<h1>Hello {name}</h1>"

# Exploit:
# /hello?name=<script>alert('XSS')</script>

# FIX → use Jinja templates (auto-escape)
# or markupsafe.escape(name)`}
            </pre>
          </div>

          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-4 py-2 border-b border-border flex items-center gap-2 bg-secondary/50">
              <Terminal className="w-4 h-4 text-primary" />
              <span className="mono text-xs">scanner.py — Header & XSS scanner</span>
            </div>
            <pre className="p-5 text-xs mono leading-relaxed overflow-x-auto text-foreground/90">
{`import requests

REQUIRED = ['Content-Security-Policy',
            'Strict-Transport-Security',
            'X-Frame-Options',
            'X-Content-Type-Options',
            'Referrer-Policy']

def scan(url):
    r = requests.get(url, timeout=5)
    print(f"[+] {url} -> {r.status_code}")
    for h in REQUIRED:
        ok = 'OK' if h in r.headers else 'MISSING'
        print(f"  {ok:8} {h}")

    payload = "<script>xss</script>"
    body = requests.get(url, params={'q':payload}).text
    if payload in body:
        print("  [!] Reflected XSS on ?q=")

scan('http://testphp.vulnweb.com/')`}
            </pre>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-4 mono text-xs text-muted-foreground">
          <div>// Built with OWASP Top 10 · For educational use in safe environments only.</div>
          <div className="flex items-center gap-4">
            <a href="/Security_Assessment_Report.pdf" download className="hover:text-primary inline-flex items-center gap-1">
              <FileDown className="w-3 h-3" /> PDF Report
            </a>
            <a href="https://owasp.org/www-project-top-ten/" target="_blank" rel="noreferrer" className="hover:text-primary inline-flex items-center gap-1">
              <ExternalLink className="w-3 h-3" /> OWASP
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
