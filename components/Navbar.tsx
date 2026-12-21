"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Terminal, 
  Sparkles, 
  Menu, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Github 
} from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Terminal className="h-4.5 w-4.5 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="text-lg font-bold tracking-tight text-white">
                Docu<span className="text-indigo-400">Pulse</span>
              </span>
              <span className="hidden xl:inline-block rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-300 border border-indigo-500/20">
                Amazon Bedrock
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex lg:items-center lg:gap-5 xl:gap-7">
          <Link
            href="#features"
            className="whitespace-nowrap text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            className="whitespace-nowrap text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Pricing
          </Link>
          <Link
            href="#architecture"
            className="whitespace-nowrap flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <Cpu className="h-4 w-4 text-indigo-400 shrink-0" />
            Architecture
          </Link>
          <Link
            href="#specs-demo"
            className="whitespace-nowrap text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Live Specs
          </Link>
          <Link
            href="#security"
            className="whitespace-nowrap flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            Security
          </Link>
          <Link
            href="/dashboard"
            className="whitespace-nowrap text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Dashboard
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex lg:items-center lg:gap-3 shrink-0">
          <Link
            href="/login"
            className="whitespace-nowrap px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="whitespace-nowrap relative inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500 hover:shadow-indigo-500/50 transition-all duration-200"
          >
            <span>Start Free</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-slate-800 bg-slate-950/95 px-4 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-white"
            >
              Features
            </Link>
            <Link
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-white"
            >
              Pricing
            </Link>
            <Link
              href="#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-base font-medium text-slate-300 hover:text-white"
            >
              <Cpu className="h-4 w-4 text-indigo-400" />
              Architecture
            </Link>
            <Link
              href="#specs-demo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-white"
            >
              Live Spec Generator
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-indigo-400 hover:text-indigo-300"
            >
              Launch Dashboard
            </Link>
            <div className="mt-4 flex flex-col gap-2.5 pt-4 border-t border-slate-800">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center rounded-lg border border-slate-700 py-2 text-sm font-medium text-slate-200 hover:bg-slate-900"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
