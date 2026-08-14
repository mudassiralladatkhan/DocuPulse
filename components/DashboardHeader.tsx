"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Sparkles, 
  RefreshCw, 
  Menu, 
  ShieldCheck, 
  Layers, 
  ExternalLink,
  Check,
  Zap,
  Globe
} from "lucide-react";

interface DashboardHeaderProps {
  onOpenMobileSidebar: () => void;
}

export function DashboardHeader({ onOpenMobileSidebar }: DashboardHeaderProps) {
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDone, setSyncDone] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState("Acme Corp / Production");

  const handleGlobalSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncDone(true);
      setTimeout(() => setSyncDone(false), 2500);
    }, 1200);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl px-4 sm:px-6 lg:px-8">
      {/* Left side: Mobile menu & Workspace selector */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileSidebar}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900 hover:text-white lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Workspace Dropdown */}
        <div className="relative">
          <button
            onClick={() => setWorkspaceOpen(!workspaceOpen)}
            className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white hover:border-slate-700 transition-colors"
          >
            <div className="flex h-4 w-4 items-center justify-center rounded bg-indigo-600 text-[10px] font-bold text-white">
              A
            </div>
            <span className="max-w-[140px] sm:max-w-[200px] truncate">
              {activeWorkspace}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {workspaceOpen && (
            <div className="absolute left-0 mt-2 w-60 rounded-xl border border-slate-800 bg-slate-900 p-1.5 shadow-2xl z-50">
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase text-slate-400">
                Switch Organization Workspace
              </div>
              <button
                onClick={() => {
                  setActiveWorkspace("Acme Corp / Production");
                  setWorkspaceOpen(false);
                }}
                className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-white hover:bg-slate-800 text-left"
              >
                <span>Acme Corp / Production</span>
                {activeWorkspace === "Acme Corp / Production" && (
                  <Check className="h-3.5 w-3.5 text-indigo-400" />
                )}
              </button>
              <button
                onClick={() => {
                  setActiveWorkspace("Acme Corp / Staging & QA");
                  setWorkspaceOpen(false);
                }}
                className="w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-xs text-white hover:bg-slate-800 text-left"
              >
                <span>Acme Corp / Staging & QA</span>
                {activeWorkspace === "Acme Corp / Staging & QA" && (
                  <Check className="h-3.5 w-3.5 text-indigo-400" />
                )}
              </button>
              <div className="mt-1 pt-1 border-t border-slate-800">
                <Link
                  href="/dashboard/settings"
                  onClick={() => setWorkspaceOpen(false)}
                  className="w-full flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-indigo-400 hover:bg-indigo-950/40 text-left"
                >
                  + Add AWS Account Link
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Environment Badge */}
        <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 border border-emerald-500/20">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>us-east-1 (Bedrock Connected)</span>
        </div>
      </div>

      {/* Right side: Global Actions & User Profile */}
      <div className="flex items-center gap-3">
        {/* Quick Sync Button */}
        <button
          onClick={handleGlobalSync}
          disabled={isSyncing}
          className={`hidden sm:inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
            syncDone
              ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/40"
              : isSyncing
              ? "bg-slate-800 text-slate-400 cursor-not-allowed"
              : "bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 border border-indigo-500/30"
          }`}
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? "animate-spin" : ""}`} />
          <span>{syncDone ? "All Repos Synced!" : isSyncing ? "Triggering CI..." : "Sync All Specs"}</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setNotificationOpen(!notificationOpen)}
            className="relative rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-white"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
          </button>

          {notificationOpen && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800 bg-slate-900 p-3 shadow-2xl z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-white">
                  Bedrock Agent Notifications
                </span>
                <span className="text-[10px] text-indigo-400 font-mono">
                  3 unread
                </span>
              </div>
              <div className="mt-2 space-y-2 text-xs">
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800">
                  <p className="font-semibold text-slate-200">
                    Payment Service Spec Published
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    OpenAPI 3.1 schema uploaded to S3 bucket.
                  </p>
                  <span className="text-[10px] text-slate-500 font-mono">
                    2m ago
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-950/80 border border-slate-800">
                  <p className="font-semibold text-slate-200">
                    Test Coverage Delta +4.2%
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    8 synthetic integration tests generated.
                  </p>
                  <span className="text-[10px] text-slate-500 font-mono">
                    14m ago
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Widget */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-xs shadow-md shadow-indigo-600/30">
            MK
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-semibold text-white leading-none">
              Mudassir Khan
            </span>
            <span className="text-[10px] text-slate-400 font-mono mt-0.5">
              mudassir@docupulse.tech
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
