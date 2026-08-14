"use client";

import React, { useState } from "react";
import { 
  FileCode2, 
  Search, 
  Filter, 
  Download, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Copy, 
  Check, 
  Send, 
  Cpu, 
  Layers, 
  Lock, 
  ExternalLink,
  Code2,
  RefreshCw
} from "lucide-react";
import { EndpointSpec, initialEndpoints } from "@/lib/mock-data";

export default function GeneratedSpecsPage() {
  const [endpoints, setEndpoints] = useState<EndpointSpec[]>(initialEndpoints);
  const [selectedEndpointId, setSelectedEndpointId] = useState<string>("ep-1");
  const [searchQuery, setSearchQuery] = useState("");
  const [methodFilter, setMethodFilter] = useState("ALL");
  const [copied, setCopied] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState<{
    status: number;
    latency: string;
    body: string;
  } | null>(null);

  const selectedEndpoint =
    endpoints.find((ep) => ep.id === selectedEndpointId) || endpoints[0];

  const filteredEndpoints = endpoints.filter((ep) => {
    const matchesSearch =
      ep.path.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.repositoryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMethod =
      methodFilter === "ALL" || ep.method.toUpperCase() === methodFilter.toUpperCase();
    return matchesSearch && matchesMethod;
  });

  const getMethodBadge = (method: EndpointSpec["method"]) => {
    switch (method) {
      case "GET":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "POST":
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/30";
      case "PUT":
        return "bg-amber-500/10 text-amber-400 border-amber-500/30";
      case "DELETE":
        return "bg-rose-500/10 text-rose-400 border-rose-500/30";
      case "PATCH":
        return "bg-purple-500/10 text-purple-400 border-purple-500/30";
    }
  };

  const handleCopySpec = () => {
    const fullSpec = JSON.stringify(
      {
        openapi: "3.1.0",
        info: {
          title: selectedEndpoint.repositoryName,
          version: selectedEndpoint.version,
        },
        paths: {
          [selectedEndpoint.path]: {
            [selectedEndpoint.method.toLowerCase()]: {
              summary: selectedEndpoint.summary,
              tags: selectedEndpoint.tags,
              requestBody: selectedEndpoint.requestBodySchema
                ? JSON.parse(selectedEndpoint.requestBodySchema)
                : undefined,
              responses: selectedEndpoint.responseSchema
                ? JSON.parse(selectedEndpoint.responseSchema)
                : undefined,
            },
          },
        },
      },
      null,
      2
    );
    navigator.clipboard.writeText(fullSpec);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecuteMockRequest = () => {
    setIsExecuting(true);
    setExecutionResult(null);

    setTimeout(() => {
      setIsExecuting(false);
      setExecutionResult({
        status: 200,
        latency: selectedEndpoint.latencyP99,
        body: JSON.stringify(
          {
            success: true,
            verifiedBy: "DocuPulse Bedrock Runner",
            timestamp: new Date().toISOString(),
            data: {
              acknowledged: true,
              route: selectedEndpoint.path,
              method: selectedEndpoint.method,
            },
          },
          null,
          2
        ),
      });
    }, 700);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Generated API Specifications
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time OpenAPI 3.1 & Postman contracts extracted directly from code AST with Amazon Bedrock.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopySpec}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied Spec!" : "Copy OpenAPI 3.1"}</span>
          </button>
          <button
            onClick={() => alert("Downloading OpenAPI 3.1 bundle directly from Amazon S3 Spec Vault...")}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export S3 Bundle</span>
          </button>
        </div>
      </div>

      {/* Two Column Layout: Endpoints Explorer (Left) & Schema Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Endpoints List (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          {/* Filters */}
          <div className="space-y-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by path or tag..."
                className="w-full rounded-xl border border-slate-800 bg-slate-900 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center rounded-lg bg-slate-900 p-1 border border-slate-800 text-[11px] overflow-x-auto">
              {["ALL", "GET", "POST", "PUT", "DELETE"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMethodFilter(m)}
                  className={`px-2.5 py-1 rounded font-medium transition-colors ${
                    methodFilter === m ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Endpoints List */}
          <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
            {filteredEndpoints.map((ep) => {
              const isSelected = selectedEndpointId === ep.id;

              return (
                <div
                  key={ep.id}
                  onClick={() => {
                    setSelectedEndpointId(ep.id);
                    setExecutionResult(null);
                  }}
                  className={`group rounded-xl border p-3.5 cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-950/30 shadow-md shadow-indigo-500/10"
                      : "border-slate-800 bg-slate-900/70 hover:border-slate-700 hover:bg-slate-900"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold border ${getMethodBadge(
                          ep.method
                        )}`}
                      >
                        {ep.method}
                      </span>
                      <span className="font-mono text-xs font-semibold text-white truncate max-w-[200px]">
                        {ep.path}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded ${
                        ep.status === "verified"
                          ? "text-emerald-400 bg-emerald-500/10"
                          : ep.status === "drift_detected"
                          ? "text-amber-400 bg-amber-500/10"
                          : "text-slate-400 bg-slate-800"
                      }`}
                    >
                      {ep.status === "verified" ? "Verified" : ep.status === "drift_detected" ? "Drift Detected" : "Draft"}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-1 mb-2">
                    {ep.summary}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-800/80">
                    <span>{ep.repositoryName}</span>
                    <span className="text-slate-400">{ep.lastUpdated}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Schema Inspector & Test Runner (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-5 shadow-xl space-y-5">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-2 py-0.5 font-mono text-xs font-bold border ${getMethodBadge(
                      selectedEndpoint.method
                    )}`}
                  >
                    {selectedEndpoint.method}
                  </span>
                  <h3 className="font-mono text-base font-bold text-white">
                    {selectedEndpoint.path}
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  {selectedEndpoint.summary}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExecuteMockRequest}
                  disabled={isExecuting}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-emerald-600/30 hover:bg-emerald-500 active:scale-95 disabled:bg-slate-800"
                >
                  <Send className={`h-3 w-3 ${isExecuting ? "animate-spin" : ""}`} />
                  <span>{isExecuting ? "Invoking API..." : "Execute Test"}</span>
                </button>
              </div>
            </div>

            {/* Tags & Security info */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[11px] font-mono text-slate-400">Tags:</span>
              {selectedEndpoint.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-indigo-300 font-mono"
                >
                  #{tag}
                </span>
              ))}
              <span className="ml-auto text-[11px] text-slate-400 font-mono flex items-center gap-1">
                <Lock className="h-3 w-3 text-emerald-400" />
                Auth: Bearer JWT
              </span>
            </div>

            {/* Request Schema */}
            {selectedEndpoint.requestBodySchema && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-slate-300 font-mono">
                    REQUEST BODY SCHEMA (application/json)
                  </span>
                  <span className="text-[10px] text-indigo-400 font-mono">
                    OpenAPI 3.1.0 Strict
                  </span>
                </div>
                <div className="rounded-xl bg-slate-950 p-3.5 border border-slate-800/90 font-mono text-xs text-slate-200 overflow-x-auto">
                  <pre>{selectedEndpoint.requestBodySchema}</pre>
                </div>
              </div>
            )}

            {/* Response Schema */}
            {selectedEndpoint.responseSchema && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-slate-300 font-mono">
                    RESPONSE SCHEMA (200 OK)
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono">
                    p99: {selectedEndpoint.latencyP99}
                  </span>
                </div>
                <div className="rounded-xl bg-slate-950 p-3.5 border border-slate-800/90 font-mono text-xs text-emerald-300/90 overflow-x-auto">
                  <pre>{selectedEndpoint.responseSchema}</pre>
                </div>
              </div>
            )}

            {/* Live Mock Execution Console */}
            {executionResult && (
              <div className="rounded-xl bg-slate-950 border border-emerald-500/40 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-emerald-400 font-bold">
                      HTTP {executionResult.status} SUCCESS
                    </span>
                  </div>
                  <span className="text-slate-400">
                    Latency: {executionResult.latency}
                  </span>
                </div>
                <pre className="text-xs font-mono text-slate-300 overflow-x-auto">
                  <code>{executionResult.body}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
