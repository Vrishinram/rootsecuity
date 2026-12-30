<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:070B14,50:0F2922,100:00D4AA&height=210&section=header&text=RootSecurity&fontSize=50&fontColor=FFFFFF&fontAlignY=38&desc=Interactive%20OWASP%20Top%2010%20Security%20Assessment%20%26%20Audit%20Report&descAlignY=58&descSize=16" width="100%" alt="RootSecurity Banner"/>

<p>
  <strong>An interactive OWASP Top 10 web security assessment platform and downloadable PDF audit report mapping 7 vulnerabilities across 5 startup web app attack surfaces.</strong>
</p>

<p>
  <img src="https://img.shields.io/badge/TanStack%20Start-React%2019-00D4AA?style=for-the-badge&logo=react&logoColor=black" alt="TanStack Start"/>
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4"/>
  <img src="https://img.shields.io/badge/OWASP-Top%2010-EF4444?style=for-the-badge" alt="OWASP Top 10"/>
  <img src="https://img.shields.io/badge/Report-PDF%20Included-F59E0B?style=for-the-badge" alt="PDF Report"/>
</p>

<p>
  <a href="#-overview">Overview</a> &bull;
  <a href="#-attack-surfaces--routes">Routes</a> &bull;
  <a href="#-architecture">Architecture</a> &bull;
  <a href="#-tech-stack">Tech Stack</a> &bull;
  <a href="#-quick-start">Quick Start</a> &bull;
  <a href="#-project-structure">Structure</a>
</p>

</div>

---

## 🎯 Overview

**RootSecurity** (`rootsecuity`) is an interactive **OWASP Top 10 security assessment web app** built for a startup web application's five primary attack surfaces: **Login &amp; Registration**, **User Dashboard**, **File Upload**, **Payment Integration**, and **Admin Panel**. It pairs live vulnerable-vs-mitigated demo modules with a downloadable executive PDF report (`public/Security_Assessment_Report.pdf`).

> [!IMPORTANT]
> Built strictly for **educational and defensive security training** in safe lab environments. Do **not** deploy or run vulnerable patterns against systems you do not own.

---

## ✨ Key Assessment Sections

| Section | Coverage |
| :--- | :--- |
| **1. Vulnerability Identification** | 7 OWASP-mapped findings: SQLi, XSS, Broken Auth, Insecure File Upload, Sensitive Data Exposure, CSRF &amp; Weak Password Policy |
| **2. Risk Analysis** | Attack vector, business impact, and severity rating per finding |
| **3. Mitigation Strategies** | Concrete fixes: parameterized queries, CSP, MFA, Argon2/bcrypt, tokenization &amp; `SameSite` cookies |
| **4. Bonus Modules** | Reflected-XSS PoC walkthrough and a Python security-header / XSS scanner |
| **5. Downloadable Audit PDF** | Committed executive report at `public/Security_Assessment_Report.pdf` linked from nav &amp; footer |

---

## 🌐 Attack Surfaces &amp; Routes

| Route | Module | Assessed Vulnerabilities |
| :--- | :--- | :--- |
| `/` | Executive Overview | Full findings matrix, bonus demos &amp; PDF download |
| `/app/login` | Login &amp; Registration | SQL Injection, weak password policy |
| `/app/dashboard` | User Dashboard | Stored XSS, sensitive data exposure |
| `/app/upload` | File Upload | RCE via unrestricted file upload |
| `/app/payment` | Payment Integration | Raw card storage, IDOR |
| `/app/admin` | Admin Panel | CSRF, broken access control |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    U["Auditor / Learner"] --> WEB["TanStack Start App (React 19 + Vite 7)"]
    WEB --> OV["/ — Findings Matrix & Bonus PoCs"]
    WEB --> DEMO["/app/* — 5 Interactive Attack-Surface Modules"]
    DEMO --> NOTES["VulnNote vs FixNote Remediation Cards"]
    WEB --> PDF["public/Security_Assessment_Report.pdf"]
```

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | TanStack Start (`@tanstack/react-start`, React 19, Vite 7, SSR-ready) |
| **Styling &amp; UI** | Tailwind CSS v4, Radix UI / shadcn primitives, `lucide-react`, `recharts`, `motion` |
| **Runtime &amp; Tooling** | Bun, TypeScript 5.8, ESLint, Prettier, Zod |
| **PDF Generation** | Python `reportlab` |

---

## 🚀 Quick Start

```bash
# 1. Clone & install
git clone https://github.com/Vrishinram/rootsecuity.git
cd rootsecuity
bun install

# 2. Start dev server (http://localhost:5173)
bun run dev

# 3. Production build
bun run build
```

### Regenerating the PDF Report

The compiled report is committed at `public/Security_Assessment_Report.pdf`. If you regenerate it with a custom generator script:

```bash
pip install reportlab
python scripts/generate_report.py
```

---

## 📁 Project Structure

```text
rootsecuity/
├── public/
│   └── Security_Assessment_Report.pdf   # Downloadable audit report
├── src/
│   ├── routes/
│   │   ├── __root.tsx                   # Root layout
│   │   ├── index.tsx                    # Landing page (findings + bonus)
│   │   ├── app.tsx                      # Interactive demo shell
│   │   ├── app.login.tsx                # Login & registration module
│   │   ├── app.dashboard.tsx            # Dashboard module
│   │   ├── app.upload.tsx               # File upload module
│   │   ├── app.payment.tsx              # Payment module
│   │   └── app.admin.tsx                # Admin panel module
│   ├── components/
│   │   ├── demo-ui.tsx                  # ModuleHeader, VulnNote, FixNote, Panel
│   │   └── ui/                          # Radix / shadcn UI components
│   ├── hooks/                           # Custom React hooks
│   ├── lib/                             # Utilities & server helpers
│   └── styles.css                       # Semantic dark security-terminal tokens
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 📄 License

**MIT License** — educational and defensive use only.

---

<div align="center">

<p><strong>Built with 🛡️ by Vrishin Ram K</strong></p>

<p>
  <a href="https://github.com/Vrishinram"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/></a>
  <a href="https://linkedin.com/in/vrishin-ram-k"><img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/></a>
  <a href="https://portfolio-vrishinrams-projects.vercel.app"><img src="https://img.shields.io/badge/Portfolio-00D4AA?style=for-the-badge&logo=googlechrome&logoColor=black" alt="Portfolio"/></a>
</p>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:070B14,50:0F2922,100:00D4AA&height=90&section=footer" width="100%" alt="Footer Wave"/>

</div>
