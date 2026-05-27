# Security Assessment Report — Startup Web App

An interactive **OWASP Top 10** security assessment for a startup web application covering five attack surfaces: **Login & Registration, User Dashboard, File Upload, Payment Integration, and Admin Panel**.

Ships with:
- A live web app showing vulnerabilities, risks, and mitigations
- A downloadable **PDF report** (`public/Security_Assessment_Report.pdf`)
- Interactive demo modules for each of the 5 attack surfaces

> For educational use in safe environments only.

---

## Sections

1. **Vulnerability Identification** — 7 OWASP-mapped issues (SQLi, XSS, Broken Auth, Insecure File Upload, Sensitive Data Exposure, CSRF, Weak Password Policy)
2. **Risk Analysis** — attack vector, business impact, and severity per finding
3. **Mitigation Strategies** — concrete fixes (parameterized queries, CSP, MFA, argon2/bcrypt, tokenization, SameSite cookies, etc.)
4. **Bonus** — reflected-XSS PoC and a Python security-header / XSS scanner

---

## Routes

| Route | Module |
|-------|--------|
| `/` | Findings + bonus demos + PDF download |
| `/app/login` | Login & Registration (SQLi, weak password policy) |
| `/app/dashboard` | User Dashboard (stored XSS, sensitive data exposure) |
| `/app/upload` | File Upload (RCE via unrestricted upload) |
| `/app/payment` | Payment Integration (raw card storage, IDOR) |
| `/app/admin` | Admin Panel (CSRF, broken access control) |

---

## Tech Stack

- **TanStack Start** (React 19 + Vite 7, SSR-ready)
- **Tailwind CSS v4** with a custom dark security-terminal theme
- **lucide-react** icons
- **reportlab** (Python) for PDF generation

---

## Getting Started

```bash
# install
bun install

# dev server
bun run dev

# production build
bun run build
```

Open http://localhost:5173.

---

## Regenerating the PDF Report

The PDF is committed at `public/Security_Assessment_Report.pdf` and linked from the nav and footer. To regenerate:

```bash
pip install reportlab
python scripts/generate_report.py
```

---

## Project Structure

```
src/
  routes/
    index.tsx          # landing page (findings + bonus)
    app.tsx            # demo layout
    app.login.tsx
    app.dashboard.tsx
    app.upload.tsx
    app.payment.tsx
    app.admin.tsx
  components/
    demo-ui.tsx        # ModuleHeader, VulnNote, FixNote, Panel
  styles.css           # design tokens (semantic colors)
public/
  Security_Assessment_Report.pdf
```

---

## License

MIT — educational use. Do not run the vulnerable patterns against systems you don't own.
