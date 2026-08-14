"use client";

import React, { useState } from "react";
import { 
  ShieldCheck, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles, 
  Copy, 
  Check, 
  Bot, 
  Cpu, 
  Terminal, 
  RefreshCw,
  Code2,
  Filter,
  Plus
} from "lucide-react";
import { TestSuite, initialTestSuites } from "@/lib/mock-data";

export default function TestSuitesPage() {
  const [testSuites, setTestSuites] = useState<TestSuite[]>(initialTestSuites);
  const [selectedSuiteId, setSelectedSuiteId] = useState<string>("test-1");
  const [copied, setCopied] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([]);

  const selectedSuite =
    testSuites.find((t) => t.id === selectedSuiteId) || testSuites[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(selectedSuite.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunSuite = () => {
    setIsRunning(true);
    setConsoleOutput([
      `[DocuPulse Runner] Launching containerized Jest/Playwright runner...`,
      `[DocuPulse Runner] Binding VPC endpoint to ${selectedSuite.targetEndpoint}...`,
    ]);

    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        `✓ [AUTH] Validated HMAC crypto signature generation (18ms)`,
        `✓ [CONTRACT] Verified JSON schema contract matching OpenAPI 3.1 (22ms)`,
        `✓ [NEGATIVE] Confirmed 401 Unauthorized rejection on tampered payload (14ms)`,
        `\nPASS: ${selectedSuite.name} (${selectedSuite.testsCount}/${selectedSuite.testsCount} passed, 0 failed)`,
        `Done in ${selectedSuite.durationMs}ms.`,
      ]);
      setIsRunning(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Agentic Integration Test Suites
            </h1>
            <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-300 border border-indigo-500/20">
              Bedrock Synthesized
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Automated functional e2e and contract tests synthesized whenever code changes are committed.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleRunSuite}
            disabled={isRunning}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 disabled:bg-slate-800 transition-colors"
          >
            <Play className={`h-3.5 w-3.5 ${isRunning ? "animate-spin" : "fill-current"}`} />
            <span>{isRunning ? "Running Test Pipeline..." : "Execute Test Suite"}</span>
          </button>
        </div>
      </div>

      {/* Grid Layout: Test Suites list (Left) + Code & Runner (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Test Suite Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-semibold uppercase text-slate-400 px-1">
            Available Test Suites ({testSuites.length})
          </div>

          <div className="space-y-3">
            {testSuites.map((suite) => {
              const isSelected = selectedSuiteId === suite.id;

              return (
                <div
                  key={suite.id}
                  onClick={() => {
                    setSelectedSuiteId(suite.id);
                    setConsoleOutput([]);
                  }}
                  className={`group rounded-2xl border p-4 cursor-pointer transition-all ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-950/20 shadow-xl shadow-indigo-500/10"
                      : "border-slate-800 bg-slate-900/80 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-sm text-white group-hover:text-indigo-300 transition-colors">
                      {suite.name}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        suite.status === "passed"
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                      }`}
                    >
                      {suite.status === "passed" ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <XCircle className="h-3 w-3" />
                      )}
                      {suite.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="font-mono text-xs text-indigo-400 mb-3 truncate">
                    {suite.targetEndpoint}
                  </div>

                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-950/80 p-2 border border-slate-800/80 text-center text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">TESTS</span>
                      <span className="font-bold text-white font-mono">{suite.testsCount}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">ASSERTIONS</span>
                      <span className="font-bold text-emerald-400 font-mono">{suite.assertionsPassed}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block font-mono">DELTA</span>
                      <span className="font-bold text-cyan-400 font-mono">{suite.coverageDelta}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>{suite.repositoryName}</span>
                    <span>Ran {suite.lastRun}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Code Viewer & Interactive Console (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Code Viewer Panel */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950 px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                <Code2 className="h-4 w-4 text-indigo-400" />
                <span>Playwright / Jest TypeScript Test Script</span>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 border border-slate-700/60"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy Code"}</span>
              </button>
            </div>

            <div className="p-4 bg-slate-950/60 overflow-x-auto max-h-[360px]">
              <pre className="text-xs font-mono text-slate-200 leading-relaxed">
                <code>{selectedSuite.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Test Execution Terminal Console */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs shadow-xl space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-400" />
                <span className="font-bold text-white">Live Execution Terminal</span>
              </div>
              <span className="text-[10px] text-slate-400">
                AWS Lambda Runner &bull; Node 20.x
              </span>
            </div>

            {consoleOutput.length === 0 ? (
              <div className="py-6 text-center text-slate-400 space-y-2">
                <p>Click "Execute Test Suite" to run this suite against staging environment.</p>
              </div>
            ) : (
              <div className="space-y-1 text-slate-300">
                {consoleOutput.map((line, idx) => (
                  <div
                    key={idx}
                    className={line.includes("PASS") ? "text-emerald-400 font-bold" : line.includes("✓") ? "text-cyan-300" : "text-slate-400"}
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
