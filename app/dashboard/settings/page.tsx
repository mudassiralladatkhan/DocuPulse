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
  const [awsRoleArn, setAwsRoleArn] = useState("arn:aws:iam::123456789012:role/DocuPulseBedrockExecutionRole");
  const [bedrockModel, setBedrockModel] = useState("anthropic.claude-3-5-sonnet");
  const [s3BucketName, setS3BucketName] = useState("docupulse-specs-acme-prod-useast1");
  const [kmsKeyArn, setKmsKeyArn] = useState("arn:aws:kms:us-east-1:123456789012:key/cmk-99120-bedrock-docs");
  const [webhookSecret, setWebhookSecret] = useState("whsec_dp_bedrock_live_99a8182b0e9f193c");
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
            AWS Integration & Engine Settings
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Configure Amazon Bedrock foundation models, IAM cross-account roles, S3 encrypted vaults, and webhook keys.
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
          <span>{isSaving ? "Validating IAM..." : saveSuccess ? "Saved Successfully!" : "Save AWS Settings"}</span>
        </button>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6">
        {/* Section 1: Amazon Bedrock Foundation Model */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">
                Amazon Bedrock Foundation Model
              </h3>
              <p className="text-xs text-slate-400">
                Foundation model leveraged for AST route decompilation and Playwright synthesis
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Target Model ID
              </label>
              <select
                value={bedrockModel}
                onChange={(e) => setBedrockModel(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs font-mono text-white focus:border-indigo-500 focus:outline-none"
              >
                <option value="anthropic.claude-3-5-sonnet">
                  anthropic.claude-3-5-sonnet (Highest Reasoning & Complex AST parsing)
                </option>
                <option value="amazon.titan-text-premier-v1">
                  amazon.titan-text-premier-v1 (AWS Native & Low Latency)
                </option>
                <option value="meta.llama3-70b-instruct">
                  meta.llama3-70b-instruct (Open-Weight Bedrock Integration)
                </option>
              </select>
            </div>

            <div className="rounded-lg bg-slate-950/80 p-3 border border-slate-800 text-xs text-slate-400 font-mono space-y-1">
              <div className="text-indigo-400 font-semibold">AWS Bedrock VPC Endpoint:</div>
              <div>com.amazonaws.us-east-1.bedrock-runtime (Enabled via PrivateLink)</div>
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
