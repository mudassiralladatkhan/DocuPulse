# DocuPulse - Autonomous AI API Documentation & Testing Platform

DocuPulse is a production-ready, autonomous, AI-driven developer tool built on **Next.js 14+ (App Router)**, **TypeScript**, **Tailwind CSS**, and **Amazon Bedrock**. When developers push code to GitHub or GitLab, DocuPulse's background agents detect AST route changes, generate live OpenAPI 3.1 & Postman specifications, and synthesize end-to-end integration tests using foundation models on AWS.

---

## 🚀 Key Features

### 1. Public Marketing Landing Page (`app/page.tsx`)
- **Hero Section**: Value proposition with *"Automate Your API Documentation & Testing"*, interactive spec transformation tabs, and direct sign-up onboarding.
- **Enterprise Architecture Map (`components/ArchitectureMap.tsx`)**: Interactive AWS serverless pipeline map:
  $$\text{GitHub/GitLab Webhook} \longrightarrow \text{Amazon API Gateway} \longrightarrow \text{AWS Lambda AST Parser} \longrightarrow \text{Amazon Bedrock (Claude 3.5 Sonnet)} \longrightarrow \text{Amazon S3 Spec Vault} \longrightarrow \text{GitHub Checks Guard}$$
- **Interactive Code Transformation Demo**: Compares developer source route commits with Bedrock-synthesized OpenAPI 3.1 JSON schemas and Playwright test suites.
- **Corporate Footer**: Inquiries directed to `muffasirkhan@docupulse.tech`.

### 2. Authentication Screens
- **Signup (`app/signup/page.tsx`)**: Full Name, Company Name, Team Size selector, password strength meter, and **Business Email Custom Domain Validator** that flags generic consumer domains (`@gmail.com`, etc.) to enforce corporate AWS IAM collaboration.
- **Login (`app/login/page.tsx`)**: Email & password authentication with error state banners, "Remember Me" toggle, and an interactive "Forgot Password" modal.

### 3. Private Dashboard Interface
- **App Layout (`app/dashboard/layout.tsx`)**: Fixed left-hand developer sidebar, mobile navigation drawer, workspace switcher (`Acme Corp / Production`), and user profile widget.
- **Overview (`app/dashboard/page.tsx`)**:
  - **4 Metric Summary Cards**: Total Endpoints Tracked (1,428), Active Repositories (18), Documentation Sync Status (99.4%), and Test Coverage Percentage (94.8%).
  - **Live System Activity Log (`components/LiveActivityFeed.tsx`)**: Real-time simulated agent stream with token counters, latency trackers, and simulation trigger.
- **Connected Repositories (`app/dashboard/repositories/page.tsx`)**: Grid interface showcasing connected GitHub/GitLab repositories with branch status, Bedrock model binding, and a **"Connect New Repository"** modal.
- **Generated Specs (`app/dashboard/specs/page.tsx`)**: OpenAPI 3.1 explorer with HTTP method filters, request/response schema viewer, and interactive mock API execution console.
- **Test Suites (`app/dashboard/tests/page.tsx`)**: Synthesized Jest & Playwright test scripts with interactive live terminal execution simulation.
- **AWS Settings (`app/dashboard/settings/page.tsx`)**: Configuration for Amazon Bedrock Foundation Models (`anthropic.claude-3-5-sonnet`, `amazon.titan-text-premier-v1`), AWS IAM Cross-Account Role ARNs, and encrypted Amazon S3 bucket targets.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Strict developer dark mode: `slate-950` background, `indigo-600` primary accents)
- **Icons**: Lucide React
- **AWS Integrations**: Amazon Bedrock, AWS Lambda, Amazon S3, Amazon API Gateway, AWS IAM

---

## 💻 Local Development

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm or pnpm

### Installation
```bash
# Clone or navigate to the workspace
cd DocuPulse

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run start
```

---

## 🛡️ Enterprise Security & Contact
- **Encryption**: AES-256 KMS Customer Managed Keys (CMK)
- **Security Architecture**: Built for AWS PrivateLink & least-privilege IAM
- **Contact**: `muffasirkhan@docupulse.tech`
