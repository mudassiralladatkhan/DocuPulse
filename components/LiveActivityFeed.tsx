"use client";

import React, { useState, useEffect } from "react";
import { 
  Terminal, 
  Cpu, 
  Bot, 
  Database, 
  Network, 
  CheckCircle2, 
  Clock, 
  Play, 
  RefreshCw, 
  Sparkles,
  Filter
} from "lucide-react";
import { ActivityLog, initialActivityLogs } from "@/lib/mock-data";

interface LiveActivityFeedProps {
  limit?: number;
  showControls?: boolean;
}

export function LiveActivityFeed({ limit = 6, showControls = true }: LiveActivityFeedProps) {
  const [logs, setLogs] = useState<ActivityLog[]>(initialActivityLogs);
  const [filter, setFilter] = useState<string>("ALL");
  const [isSimulating, setIsSimulating] = useState(false);

  const getServiceBadge = (service: ActivityLog["awsService"]) => {
    switch (service) {
      case "Anthropic Claude API":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 border border-indigo-500/20">
            <Bot className="h-3 w-3 text-indigo-400" />
            Claude 3.5 Sonnet
          </span>
        );
      case "Amazon Bedrock":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-400 border border-amber-500/20">
            <Bot className="h-3 w-3" />
            Claude API
          </span>
        );
      case "AWS Lambda":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-purple-500/10 px-2 py-0.5 text-[10px] font-semibold text-purple-400 border border-purple-500/20">
            <Cpu className="h-3 w-3" />
            Lambda AST
          </span>
        );
      case "Amazon S3":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
            <Database className="h-3 w-3" />
            S3 Vault
          </span>
        );
      case "API Gateway":
        return (
          <span className="inline-flex items-center gap-1 rounded bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-400 border border-indigo-500/20">
            <Network className="h-3 w-3" />
            API Gateway
          </span>
        );
    }
  };

  const getStatusIndicator = (status: ActivityLog["status"]) => {
    switch (status) {
      case "success":
        return <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />;
      case "in_progress":
        return <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />;
      case "warning":
        return <span className="h-2 w-2 rounded-full bg-amber-400" />;
    }
  };

  const triggerLiveAgentRun = () => {
    if (isSimulating) return;
    setIsSimulating(true);

    const newLogsBatch: ActivityLog[] = [
      {
        id: "log-" + Date.now() + "-1",
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        repo: "acme-corp/payment-service",
        branch: "feature/crypto-settlement",
        event: "AST_PARSING",
        message: "Lambda detected 3 modified endpoint handlers in routes/settlement.py",
        awsService: "AWS Lambda",
        status: "success",
        durationMs: 180,
      },
      {
        id: "log-" + Date.now() + "-2",
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        repo: "acme-corp/payment-service",
        branch: "feature/crypto-settlement",
        event: "SPEC_GENERATED",
        message: "Claude 3.5 Sonnet generated OpenAPI 3.1 schema for POST /api/v1/settlement/execute",
        awsService: "Anthropic Claude API",
        status: "success",
        tokensUsed: 1980,
        durationMs: 710,
      },
      {
        id: "log-" + Date.now() + "-3",
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        repo: "acme-corp/payment-service",
        branch: "feature/crypto-settlement",
        event: "TESTS_SYNTHESIZED",
        message: "Claude 3.5 Sonnet synthesized 8 automated Jest contract test cases with 100% boundary checks",
        awsService: "Anthropic Claude API",
        status: "success",
        tokensUsed: 2450,
        durationMs: 980,
      },
      {
        id: "log-" + Date.now() + "-4",
        timestamp: new Date().toISOString().substring(11, 19) + " UTC",
        repo: "acme-corp/payment-service",
        branch: "feature/crypto-settlement",
        event: "S3_PUBLISHED",
        message: "Synced new spec artifacts to s3://docupulse-specs-prod/payment-service/v2.4.2.json",
        awsService: "Amazon S3",
        status: "success",
        durationMs: 92,
      },
    ];

    // Append sequentially with simulated delays
    newLogsBatch.forEach((newLog, idx) => {
      setTimeout(() => {
        setLogs((prev) => [newLog, ...prev]);
        if (idx === newLogsBatch.length - 1) {
          setIsSimulating(false);
        }
      }, (idx + 1) * 600);
    });
  };

  const filteredLogs = logs.filter((log) => {
    if (filter === "ALL") return true;
    return log.awsService.toLowerCase().includes(filter.toLowerCase());
  }).slice(0, limit);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-5 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
            <Terminal className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">
                Live System Activity Log
              </h3>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous background agents processing CI/CD code updates
            </p>
          </div>
        </div>

        {showControls && (
          <div className="flex items-center gap-2">
            {/* Filter pills */}
            <div className="flex items-center rounded-lg bg-slate-950 p-1 border border-slate-800 text-[11px]">
              <button
                onClick={() => setFilter("ALL")}
                className={`px-2 py-0.5 rounded font-medium transition-colors ${
                  filter === "ALL" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("Claude")}
                className={`px-2 py-0.5 rounded font-medium transition-colors ${
                  filter === "Claude" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Claude 3.5
              </button>
              <button
                onClick={() => setFilter("Lambda")}
                className={`px-2 py-0.5 rounded font-medium transition-colors ${
                  filter === "Lambda" ? "bg-purple-600 text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Lambda
              </button>
            </div>

            <button
              onClick={triggerLiveAgentRun}
              disabled={isSimulating}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                isSimulating
                  ? "bg-slate-800 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600/20 text-indigo-300 hover:bg-indigo-600/30 border border-indigo-500/30"
              }`}
            >
              <RefreshCw className={`h-3 w-3 ${isSimulating ? "animate-spin" : ""}`} />
              <span>Simulate Trigger</span>
            </button>
          </div>
        )}
      </div>

      {/* Stream List */}
      <div className="mt-4 space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-lg border border-slate-800/80 bg-slate-950/60 p-3 hover:border-slate-700 hover:bg-slate-950/90 transition-all duration-150"
          >
            <div className="flex items-start sm:items-center gap-3">
              <div className="mt-1 sm:mt-0 flex items-center justify-center">
                {getStatusIndicator(log.status)}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {getServiceBadge(log.awsService)}
                  <span className="font-mono text-xs font-semibold text-slate-300">
                    {log.repo}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 rounded bg-slate-900 px-1.5 py-0.5 border border-slate-800">
                    {log.branch}
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-mono leading-relaxed">
                  {log.message}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-slate-500 self-end sm:self-center pl-6 sm:pl-0">
              {log.tokensUsed && (
                <span className="text-amber-400/90 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                  {log.tokensUsed.toLocaleString()} tokens
                </span>
              )}
              {log.durationMs && (
                <span className="text-slate-400">
                  {log.durationMs}ms
                </span>
              )}
              <span className="text-slate-500">{log.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
