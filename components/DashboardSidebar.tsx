"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Terminal, 
  LayoutDashboard, 
  GitBranch, 
  FileCode2, 
  ShieldCheck, 
  Settings, 
  Cpu, 
  Sparkles, 
  Database, 
  ExternalLink, 
  Zap,
  Activity,
  Layers,
  ChevronRight
} from "lucide-react";

interface SidebarProps {
  onCloseMobile?: () => void;
}

export function DashboardSidebar({ onCloseMobile }: SidebarProps) {
  const pathname = usePathname();

  const navigation = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
      badge: "Live",
    },
    {
      name: "Connected Repositories",
      href: "/dashboard/repositories",
      icon: GitBranch,
      count: "5 Active",
    },
    {
      name: "Generated Specs",
      href: "/dashboard/specs",
      icon: FileCode2,
      count: "1,428",
    },
    {
      name: "Test Suites",
      href: "/dashboard/tests",
      icon: ShieldCheck,
      badge: "Bedrock",
    },
    {
      name: "Settings & AWS",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="flex h-full w-64 flex-col justify-between border-r border-slate-800/90 bg-slate-950/95 backdrop-blur-xl p-4">
      <div className="space-y-6">
        {/* Workspace Brand Header */}
        <Link href="/" className="flex items-center gap-2.5 px-2 py-1 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            <Terminal className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white tracking-tight">
                Docu<span className="text-indigo-400">Pulse</span>
              </span>
              <span className="rounded bg-indigo-500/20 px-1.5 py-0.2 text-[9px] font-bold text-indigo-300">
                PRO
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              AWS Bedrock Engine
            </p>
          </div>
        </Link>

        {/* Navigation Items */}
        <div className="space-y-1">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Platform Navigation
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={onCloseMobile}
                className={`group flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-400"
                    }`}
                  />
                  <span>{item.name}</span>
                </div>

                {item.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-mono font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {item.count && (
                  <span
                    className={`text-[10px] font-mono ${
                      isActive ? "text-indigo-100" : "text-slate-400"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </div>

        {/* Serverless Integration Card */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-indigo-400" />
              Bedrock Foundation
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Claude 3.5 Sonnet bound via us-east-1 VPC endpoint.
          </p>
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800">
            <span>Latency: 380ms</span>
            <span className="text-emerald-400">99.99% OK</span>
          </div>
        </div>
      </div>

      {/* Footer Profile Box */}
      <div className="pt-4 border-t border-slate-800/80">
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-xs border border-indigo-500/40">
              MK
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-white">
                Mudassir Khan
              </span>
              <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
                Owner &bull; Acme Corp
              </span>
            </div>
          </div>
          <Link
            href="/"
            title="Return to Public Site"
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-900"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
