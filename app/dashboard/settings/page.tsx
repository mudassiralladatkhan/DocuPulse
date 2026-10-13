"use client";

import React, { useState } from "react";
import { 
  Settings, 
  Cpu, 
  Database, 
  KeyRound, 
  ShieldCheck, 
  Save, 
  Check, 
  Copy, 
  ExternalLink, 
  Lock, 
  Network,
  RefreshCw,
  Sparkles,
  Server
} from "lucide-react";

export default function SettingsPage() {
  const [anthropicApiKey, setAnthropicApiKey] = useState("sk-ant-api03-live_99a8182b0e9f193c7d6e5a4b3c2d1e0f");
  const [selectedModel, setSelectedModel] = useState("claude-3-5-sonnet-20241022");
  const [awsRoleArn, setAwsRoleArn] = useState("arn:aws:iam::123456789012:role/DocuPulseExecutionRole");
  const [s3BucketName, setS3BucketName] = useState("docupulse-specs-acme-prod-useast1");
  const [kmsKeyArn, setKmsKeyArn] = useState("arn:aws:kms:us-east-1:123456789012:key/cmk-99120-claude-docs");
  const [webhookSecret, setWebhookSecret] = useState("whsec_dp_claude_live_99a8182b0e9f193c");
  const [autoPrBlocker, setAutoPrBlocker] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedKey, setCopiedKey] = useState(false);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 900);
  };

  const handleCopyWebhookSecret = () => {
    navigator.clipboard.writeText(webhookSecret);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            AI Engine & Cloud Settings
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure Anthropic Claude first-party API keys, model tiers, IAM cross-account roles, and S3 spec vaults.
          </p>
        </div>

        <button
          onClick={handleSaveSettings}
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 disabled:bg-slate-800 transition-colors"
        >
          {isSaving ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : saveSuccess ? (
            <Check className="h-4 w-4 text-emerald-300" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          <span>{isSaving ? "Validating Credentials..." : saveSuccess ? "Saved Successfully!" : "Save Settings"}</span>
        </button>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Section 1: Anthropic First-Party API Credentials */}
        <div className="rounded-2xl border border-indigo-500/30 bg-slate-900/90 backdrop-blur-xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">
                  Anthropic First-Party API Engine (Claude Console)
                </h3>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                  Primary
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Direct integration with Anthropic Claude API for AST decompilation, spec translation, and test synthesis
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Anthropic API Key (from Claude Console)
              </label>
              <input
                type="password"
                value={anthropicApiKey}
                onChange={(e) => setAnthropicApiKey(e.target.value)}
                placeholder="sk-ant-api03-..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Target Claude Foundation Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="claude-3-5-sonnet-20241022">
                  claude-3-5-sonnet-20241022 (Default - Unmatched Code Reasoning & AST Contract Ingestion)
                </option>
                <option value="claude-3-5-haiku-20241022">
                  claude-3-5-haiku-20241022 (High-Throughput Sub-Second Route Drift Checks)
                </option>
                <option value="claude-3-opus-20240229">
                  claude-3-opus-20240229 (Complex Multi-Repo Monolith Architecture Synthesis)
                </option>
              </select>
            </div>

            <div className="rounded-lg bg-indigo-950/20 p-3 border border-indigo-500/20 text-xs text-slate-300 font-mono space-y-1">
              <div className="text-indigo-400 font-semibold flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Anthropic Zero-Retention Commercial API Active:
              </div>
              <div className="text-slate-400 text-[11px]">
                Customer prompts and AST snippets sent to api.anthropic.com are never retained or used for model retraining.
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: AWS IAM Role & Security */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                AWS IAM Cross-Account Role
              </h3>
              <p className="text-xs text-slate-400">
                Grant DocuPulse least-privilege permission to execute Bedrock tasks within your AWS account
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Role ARN
              </label>
              <input
                type="text"
                value={awsRoleArn}
                onChange={(e) => setAwsRoleArn(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                AWS KMS CMK Key ARN (Optional for SSE Encryption)
              </label>
              <input
                type="text"
                value={kmsKeyArn}
                onChange={(e) => setKmsKeyArn(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Amazon S3 Spec Vault */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Amazon S3 Spec Vault & CDN
              </h3>
              <p className="text-xs text-slate-400">
                Where versioned OpenAPI definitions and test logs are published
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              S3 Bucket Target
            </label>
            <input
              type="text"
              value={s3BucketName}
              onChange={(e) => setS3BucketName(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Section 4: Webhook Signing Key */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                CI/CD Webhook Signing Secret
              </h3>
              <p className="text-xs text-slate-400">
                Secret HMAC key for GitHub Actions and GitLab CI runners
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="password"
              readOnly
              value={webhookSecret}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs font-mono text-slate-300 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCopyWebhookSecret}
              className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors flex items-center gap-1.5"
            >
              {copiedKey ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              <span>{copiedKey ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
