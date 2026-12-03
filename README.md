<div align="center">

# Ashok Mendonsa - Engineering Portfolio

Personal software engineering portfolio built with semantic HTML5, modern CSS, and vanilla JavaScript, deployed on Firebase Hosting.

[![Live Site](https://img.shields.io/badge/Live%20Site-ashokmendonsa.web.app-0F172A?style=for-the-badge&logo=firebase&logoColor=FFCA28)](https://ashokmendonsa.web.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ashokmendonsa-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ashokmendonsa)
[![GitHub](https://img.shields.io/badge/GitHub-AshokMendonsa-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AshokMendonsa)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

[Live Demo](https://ashokmendonsa.web.app) · [Design Overview](#design-and-architecture) · [Featured Projects](#featured-projects) · [Local Setup](#local-setup)

</div>

---

## Design and Architecture

Built without front-end frameworks so initial load stays fast and CSP rules remain strict:

- **Pinned Identity Rail** - Fixed sidebar displaying role metadata, Dark / Paper-Light theme switcher, and scroll-tracked section navigation (`01` to `04`).
- **Dual-Tone Spotlight Canvas** - `requestAnimationFrame` pointer glow layered over a subtle dot-matrix grid.
- **Domain-Color Bento Grid** - Project cards grouped and color-coded by stack (Android, Full-Stack Web, Cloud/Team, ML) with interactive domain filters and architecture blueprint modals.
- **Multi-Language Greeting Switcher** - Cycles greetings across English, Kannada, Konkani, Tulu, and Japanese.
- **Scraper-Protected Contact** - Client-side assembled contact action paired with a hidden honeypot field and strict CSP headers in [`firebase.json`](firebase.json).

---

## Tech Stack

<div align="center">

[![Languages](https://skillicons.dev/icons?i=html,css,js,py,java,kotlin,php,mysql)](https://skillicons.dev)

[![Platforms and Tooling](https://skillicons.dev/icons?i=firebase,androidstudio,django,spring,nodejs,postgres,mongodb,docker,git)](https://skillicons.dev)

</div>

---

## Featured Projects

| Project | Role & Stack | Highlights |
| :--- | :--- | :--- |
| **[FreshCart Android Suite](https://github.com/AshokMendonsa/freshcart-android-suite)** | Android Lead · `Java` `Kotlin` `Firebase` `Stripe` `Node.js` | Two-app grocery delivery system (Customer/Vendor/Driver client + Admin Operations Console) with transactional stock updates and CI APK builds. |
| **Bespoke Furniture Storefront** | Solo Full-Stack · `PHP PDO` `MySQL (3NF)` `Python` | Session-authenticated storefront using parameterized SQL queries, normalized relational tables, and Python CSV batch catalog scripts. |
| **Freelancer Hiring Portal** | 3-Dev Capstone · `Python` `Django` `MongoDB` | Two-sided marketplace with role-separated dashboards and skill-filtered job feeds. |
| **EduPulse AI** | Analytics & ML · `Python` `Scikit-Learn` `Pandas` | Formative assessment risk-detection pipeline trained across 5,000+ records with K-Fold validation. |

---

<details>
<summary><strong>NPTEL Credentials &amp; Verification Summary</strong></summary>

<br />

| Credential | Institute | Standing | Period |
| :--- | :--- | :--- | :--- |
| **Generative AI for Computer Vision** | IIT Guwahati (NPTEL) | **91% · Elite** *(25/25 Assignments, 66/75 Exam)* | Jul - Oct 2026 *(4 Credits)* |
| **Cloud Computing** | IIT Kharagpur (NPTEL) | **Elite Certified** | Jan - Apr 2026 *(4 Credits)* |

</details>

---

## Local Setup

```bash
# Serve locally via Python
python -m http.server 8080

# Or preview using the Firebase Hosting emulator
npx -y firebase-tools@latest emulators:start --only hosting

# Deploy to Firebase Hosting
npx -y firebase-tools@latest deploy --only hosting
```

---

## License

Licensed under the [MIT License](LICENSE).
