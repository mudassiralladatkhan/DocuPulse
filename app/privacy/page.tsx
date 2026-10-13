import React from "react";
import Link from "next/link";
import { Terminal, ShieldCheck, ArrowLeft, Lock, CheckCircle2 } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 bg-grid-pattern selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold text-white">
            Docu<span className="text-indigo-400">Pulse</span>
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20 mb-3">
            <ShieldCheck className="h-3.5 w-3.5" />
            Zero Customer Code Retention
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Privacy Policy & Data Protection
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Effective Date: October 14, 2024 &bull; Last Updated: October 2024
          </p>
        </div>

        <div className="space-y-8 text-sm text-slate-300 leading-relaxed">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-3">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Lock className="h-4 w-4 text-indigo-400" />
              1. Commitment to Enterprise Code Privacy
            </h2>
            <p>
              DocuPulse Inc. (&quot;DocuPulse&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) provides an autonomous API documentation and synthetic integration testing platform. We understand that your source code, Abstract Syntax Trees (ASTs), API schemas, and internal routes represent proprietary trade secrets.
            </p>
            <p className="font-semibold text-white">
              We operate under a strict zero-retention model: we never train public artificial intelligence models on your source code, endpoints, or generated test suites.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Anthropic Commercial API Data Protection</h2>
            <p>
              DocuPulse leverages the Anthropic Claude API (specifically Claude 3.5 Sonnet and Claude 3.5 Haiku) for AST route decompilation and test synthesis. All data transmitted to Anthropic via our platform is governed by Anthropic&apos;s Commercial Terms of Service:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>No Model Training:</strong> Anthropic does not use customer inputs (source code, route definitions, schemas) or outputs to train its generative models.
              </li>
              <li>
                <strong>Encrypted In-Transit & At-Rest:</strong> All inference requests are transmitted over TLS 1.3 strict encryption.
              </li>
              <li>
                <strong>Zero Prompt Retention:</strong> Prompts and completions are processed in volatile memory and purged following response completion.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Information We Collect</h2>
            <p>We collect only the minimal metadata required to orchestrate CI/CD documentation workflows:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-300">
              <li>
                <strong>Account Credentials:</strong> Name, work email address, company name, and encrypted authentication tokens.
              </li>
              <li>
                <strong>Source Control Webhook Diff:</strong> Commit hashes, modified route file paths, and AST route signatures sent by GitHub or GitLab webhooks.
              </li>
              <li>
                <strong>Generated Artifacts:</strong> OpenAPI 3.1 JSON schemas and Playwright/Jest test scripts saved strictly within your authorized Amazon S3 Spec Vault.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Compliance & Security Standards</h2>
            <p>
              DocuPulse infrastructure is architected in accordance with SOC2 Type II, ISO 27001, and GDPR guidelines. All persistent credentials and webhook secrets are encrypted with AWS KMS Customer Managed Keys (CMK) utilizing AES-256 encryption.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Contact Our Privacy Team</h2>
            <p>
              For data protection officer (DPO) inquiries, security audits, or data deletion requests, contact us directly at:
            </p>
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 font-mono text-xs text-indigo-300">
              Email: muffasirkhan@docupulse.tech<br />
              Subject: Attention: DocuPulse Data Protection Officer
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
