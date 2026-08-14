"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GitBranch, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  ExternalLink, 
  Sparkles, 
  Cpu, 
  ShieldCheck, 
  FileCode2, 
  X, 
  Github, 
  Gitlab, 
  Layers,
  ArrowRight,
  Trash2,
  Lock
} from "lucide-react";
import { Repository, initialRepositories } from "@/lib/mock-data";

export default function RepositoriesPage() {
  const [repositories, setRepositories] = useState<Repository[]>(initialRepositories);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  // Form states for new repo modal
  const [newRepoName, setNewRepoName] = useState("");
  const [newRepoProvider, setNewRepoProvider] = useState<"github" | "gitlab">("github");
  const [newRepoBranch, setNewRepoBranch] = useState("main");
  const [newRepoFramework, setNewRepoFramework] = useState<Repository["framework"]>("Next.js");
  const [newRepoModel, setNewRepoModel] = useState("anthropic.claude-3-5-sonnet");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredRepos = repositories.filter((repo) => {
    const matchesSearch = repo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repo.framework.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || repo.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleTriggerSync = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setRepositories((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: "synced", lastSynced: "Just now" } : r))
      );
      setSyncingId(null);
    }, 1200);
  };

  const handleCreateRepo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRepoName) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const newRepo: Repository = {
        id: "repo-" + Date.now(),
        name: newRepoName.trim(),
        provider: newRepoProvider,
        branch: newRepoBranch,
        endpointsCount: Math.floor(Math.random() * 30) + 12,
        lastSynced: "Just now",
        status: "synced",
        testCoverage: 95.0,
        framework: newRepoFramework,
        bedrockModel: newRepoModel,
        autoPrEnabled: true,
        webhookStatus: "active",
        recentCommit: {
          hash: "a" + Math.random().toString(16).substring(2, 8),
          message: "Initial AST extraction and Bedrock OpenAPI binding",
          author: "mudassir",
          timestamp: "Just now",
        },
      };

      setRepositories([newRepo, ...repositories]);
      setIsSubmitting(false);
      setIsModalOpen(false);
      setNewRepoName("");
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Connected Repositories
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage microservices, configure Amazon Bedrock foundation models, and monitor automated test coverage.
          </p>
        </div>

        {/* Visually Distinct Interactive "Connect New Repository" Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-5 py-2.5 text-xs font-bold text-white shadow-xl shadow-indigo-600/30 hover:from-indigo-500 hover:to-indigo-400 hover:scale-[1.02] active:scale-95 transition-all duration-200"
        >
          <Plus className="h-4 w-4" />
          <span>Connect New Repository</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search repositories by name or framework..."
            className="w-full rounded-xl border border-slate-800 bg-slate-900/90 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-slate-900 p-1 border border-slate-800 text-xs">
            <button
              onClick={() => setStatusFilter("ALL")}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                statusFilter === "ALL" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              All ({repositories.length})
            </button>
            <button
              onClick={() => setStatusFilter("synced")}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                statusFilter === "synced" ? "bg-emerald-950/60 text-emerald-300 border border-emerald-500/30" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Synced
            </button>
            <button
              onClick={() => setStatusFilter("syncing")}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                statusFilter === "syncing" ? "bg-indigo-950/60 text-indigo-300 border border-indigo-500/30" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Syncing
            </button>
          </div>
        </div>
      </div>

      {/* Repositories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredRepos.map((repo) => {
          const isSyncingThis = syncingId === repo.id || repo.status === "syncing";

          return (
            <div
              key={repo.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-xl hover:border-slate-700 hover:bg-slate-900/95 transition-all shadow-lg hover:shadow-indigo-500/5"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-white border border-slate-700">
                      {repo.provider === "github" ? (
                        <Github className="h-5 w-5" />
                      ) : (
                        <Gitlab className="h-5 w-5 text-amber-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-mono text-sm font-bold text-white group-hover:text-indigo-300 transition-colors truncate max-w-[170px]">
                        {repo.name}
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <span className="font-mono text-indigo-400">{repo.branch}</span>
                        <span>&bull;</span>
                        <span className="text-slate-400">{repo.framework}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      repo.status === "synced"
                        ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${repo.status === "synced" ? "bg-emerald-400" : "bg-indigo-400 animate-ping"}`} />
                    {repo.status.toUpperCase()}
                  </span>
                </div>

                {/* Metrics pill container */}
                <div className="grid grid-cols-2 gap-2 my-4 rounded-xl bg-slate-950/70 p-2.5 border border-slate-800/80 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">
                      ENDPOINTS
                    </span>
                    <span className="font-bold font-mono text-white text-sm">
                      {repo.endpointsCount} routes
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-mono">
                      TEST COVERAGE
                    </span>
                    <span className="font-bold font-mono text-emerald-400 text-sm">
                      {repo.testCoverage}%
                    </span>
                  </div>
                </div>

                {/* Bedrock Model Binding */}
                <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Cpu className="h-3 w-3 text-amber-400" />
                      Bedrock Model:
                    </span>
                    <span className="font-mono text-indigo-300">
                      {repo.bedrockModel.split(".")[1] || "Claude 3.5 Sonnet"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1 text-slate-400">
                      <ShieldCheck className="h-3 w-3 text-cyan-400" />
                      Auto PR Merge Guard:
                    </span>
                    <span className="font-mono text-emerald-400">
                      {repo.autoPrEnabled ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                </div>

                {/* Recent Commit Box */}
                <div className="rounded-lg bg-slate-950/90 border border-slate-800 p-2.5 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center justify-between text-slate-400 mb-1">
                    <span className="text-indigo-400 font-semibold">#{repo.recentCommit.hash}</span>
                    <span>{repo.recentCommit.timestamp}</span>
                  </div>
                  <p className="text-slate-300 truncate">
                    {repo.recentCommit.message}
                  </p>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <Link
                  href={`/dashboard/specs?repo=${repo.id}`}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
                >
                  <FileCode2 className="h-3.5 w-3.5 text-indigo-400" />
                  <span>View Specs</span>
                </Link>

                <button
                  onClick={() => handleTriggerSync(repo.id)}
                  disabled={isSyncingThis}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    isSyncingThis
                      ? "bg-slate-800 text-slate-400 cursor-not-allowed"
                      : "bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30 border border-indigo-500/30"
                  }`}
                >
                  <RefreshCw className={`h-3 w-3 ${isSyncingThis ? "animate-spin" : ""}`} />
                  <span>{isSyncingThis ? "Analyzing..." : "Trigger AST Sync"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Connect New Repository Interactive Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                  <GitBranch className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Connect New Repository
                  </h3>
                  <p className="text-xs text-slate-400">
                    Hook webhook AST triggers into Amazon Bedrock engine
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRepo} className="space-y-4">
              {/* Provider */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Git Provider
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewRepoProvider("github")}
                    className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border ${
                      newRepoProvider === "github"
                        ? "bg-indigo-600/20 border-indigo-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub App</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewRepoProvider("gitlab")}
                    className={`flex items-center justify-center gap-2 rounded-lg p-2.5 text-xs font-semibold border ${
                      newRepoProvider === "gitlab"
                        ? "bg-indigo-600/20 border-indigo-500 text-white"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                    }`}
                  >
                    <Gitlab className="h-4 w-4 text-amber-500" />
                    <span>GitLab CI</span>
                  </button>
                </div>
              </div>

              {/* Repo Name */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Repository Name / Slug
                </label>
                <input
                  type="text"
                  required
                  value={newRepoName}
                  onChange={(e) => setNewRepoName(e.target.value)}
                  placeholder="org-name/service-backend"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {/* Branch & Framework */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Default Branch
                  </label>
                  <input
                    type="text"
                    required
                    value={newRepoBranch}
                    onChange={(e) => setNewRepoBranch(e.target.value)}
                    placeholder="main"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    API Framework
                  </label>
                  <select
                    value={newRepoFramework}
                    onChange={(e) => setNewRepoFramework(e.target.value as any)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="Next.js">Next.js App Router</option>
                    <option value="FastAPI">FastAPI (Python)</option>
                    <option value="Express">Express / Node.js</option>
                    <option value="Go Fiber">Go Fiber / Gin</option>
                    <option value="Spring Boot">Java Spring Boot</option>
                  </select>
                </div>
              </div>

              {/* Amazon Bedrock Model selection */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Amazon Bedrock Synthesis Model
                </label>
                <select
                  value={newRepoModel}
                  onChange={(e) => setNewRepoModel(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none font-mono"
                >
                  <option value="anthropic.claude-3-5-sonnet">anthropic.claude-3-5-sonnet (Recommended)</option>
                  <option value="amazon.titan-text-premier-v1">amazon.titan-text-premier-v1</option>
                  <option value="meta.llama3-70b-instruct">meta.llama3-70b-instruct</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2 text-xs font-bold text-white hover:bg-indigo-500 active:scale-95 disabled:bg-slate-800"
                >
                  {isSubmitting ? (
                    <span className="inline-flex items-center gap-2">
                      <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                      Binding AWS Webhook...
                    </span>
                  ) : (
                    <>
                      <span>Complete Connection</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
