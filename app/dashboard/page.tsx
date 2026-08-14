"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Network, 
  GitBranch, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowRight, 
  Sparkles, 
  Cpu, 
  Database, 
  Terminal, 
  Play, 
  Layers, 
  Clock, 
  AlertCircle,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { 
  initialMetrics, 
  initialRepositories, 
  initialEndpoints 
} from "@/lib/mock-data";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";

export default function DashboardOverviewPage() {
  const [metrics, setMetrics] = useState(initialMetrics);
  const [syncingRepoId, setSyncingRepoId] = useState<string | null>(null);

  const handleManualSync = (repoId: string) => {
    setSyncingRepoId(repoId);
    setTimeout(() => {
      setSyncingRepoId(null);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-slate-950 p-6 backdrop-blur-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-mono font-semibold text-indigo-300 uppercase tracking-wider">
              AWS Bedrock Engine Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            DocuPulse Autonomous Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Autonomous background agents continuously parse AST route trees, generate OpenAPI 3.1 definitions, and synthesize Playwright integration tests.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/repositories"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
          >
            <GitBranch className="h-4 w-4" />
            <span>Connect Repository</span>
          </Link>
          <Link
            href="/dashboard/specs"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            <span>Explore Specs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Metric Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Endpoints Tracked */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Total Endpoints Tracked
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Network className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {metrics.totalEndpoints.toLocaleString()}
            </span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center">
              <ArrowUpRight className="h-3.5 w-3.5" />
              +14% mo
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Across 5 microservices in AWS ECS/Lambda
          </p>
        </div>

        {/* Card 2: Active Repositories */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Active Repositories
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <GitBranch className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {metrics.activeRepositories}
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              100% Webhooks Up
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            GitHub & GitLab CI/CD auto-triggers
          </p>
        </div>

        {/* Card 3: Documentation Sync Status */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Documentation Sync Status
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {metrics.syncRatePercentage}%
            </span>
            <span className="text-xs font-semibold text-emerald-400">
              Zero Drift
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Automated S3 spec distribution active
          </p>
        </div>

        {/* Card 4: Test Coverage Percentage */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-slate-700 transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Test Coverage Percentage
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <ShieldCheck className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white tracking-tight">
              {metrics.averageTestCoverage}%
            </span>
            <span className="text-xs font-semibold text-cyan-400 flex items-center">
              <ArrowUpRight className="h-3.5 w-3.5" />
              +5.4%
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Synthesized Playwright & Jest e2e suites
          </p>
        </div>
      </div>

      {/* AWS Serverless Telemetry Quick Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
        <div className="flex items-center gap-3 px-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block font-mono">
              BEDROCK INFERENCE TOKENS
            </span>
            <span className="text-base font-bold text-white">
              {metrics.bedrockTokensConsumed} <span className="text-xs font-normal text-slate-400">(Claude 3.5 Sonnet)</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-3 md:border-l border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block font-mono">
              LAMBDA AST EXECUTIONS TODAY
            </span>
            <span className="text-base font-bold text-white">
              {metrics.lambdaExecutionsToday.toLocaleString()} <span className="text-xs font-normal text-slate-400">(14ms avg)</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 px-3 md:border-l border-slate-800">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block font-mono">
              S3 SPEC STORAGE VAULT
            </span>
            <span className="text-base font-bold text-white">
              {metrics.s3SpecStorageMb} MB <span className="text-xs font-normal text-slate-400">(Encrypted SSE-KMS)</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout: Live System Activity Log + Active Repositories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Live System Activity Log (7 cols) */}
        <div className="lg:col-span-7">
          <LiveActivityFeed limit={6} showControls={true} />
        </div>

        {/* Right Column: Connected Repositories Quick View (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-5 shadow-xl">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-indigo-400" />
                <h3 className="text-sm font-semibold text-white">
                  Active Workspaces
                </h3>
              </div>
              <Link
                href="/dashboard/repositories"
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                <span>View All</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-4 space-y-3">
              {initialRepositories.slice(0, 4).map((repo) => (
                <div
                  key={repo.id}
                  className="rounded-lg border border-slate-800 bg-slate-950/70 p-3 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-white truncate max-w-[180px]">
                      {repo.name}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {repo.endpointsCount} Endpoints
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono text-slate-400">
                      Branch: <span className="text-indigo-300">{repo.branch}</span>
                    </span>
                    <span className="font-mono text-cyan-400">
                      {repo.testCoverage}% Coverage
                    </span>
                  </div>

                  <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <span className="text-[10px] text-slate-400">
                      Synced {repo.lastSynced}
                    </span>
                    <button
                      onClick={() => handleManualSync(repo.id)}
                      disabled={syncingRepoId === repo.id}
                      className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300"
                    >
                      {syncingRepoId === repo.id ? "Syncing..." : "Trigger AST Sync &rarr;"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800">
            <Link
              href="/dashboard/repositories"
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-slate-800 py-2 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              <GitBranch className="h-3.5 w-3.5 text-indigo-400" />
              <span>Connect New GitHub Repository</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
