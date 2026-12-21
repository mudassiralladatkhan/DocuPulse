"use client";

import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ArchitectureMap } from "@/components/ArchitectureMap";
import { CodeComparisonDemo } from "@/components/CodeComparisonDemo";
import { LiveActivityFeed } from "@/components/LiveActivityFeed";
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle, 
  ShieldCheck, 
  Cpu, 
  Bot, 
  Database, 
  GitPullRequest, 
  Terminal, 
  Zap, 
  Workflow, 
  Layers, 
  Lock, 
  CheckCheck, 
  Mail, 
  ExternalLink,
  Code,
  Gauge,
  Boxes
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white bg-grid-pattern relative">
      {/* Glow overlays */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[550px] bg-gradient-to-b from-indigo-900/20 via-indigo-950/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Global Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Release badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/40 px-3.5 py-1.5 text-xs font-semibold text-indigo-300 backdrop-blur-md mb-8 hover:border-indigo-400 transition-colors">
          <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
          <span>DocuPulse 2.0 Powered by Amazon Bedrock</span>
          <span className="h-1 w-1 rounded-full bg-indigo-400"></span>
          <span className="text-slate-400">Read Specs &rarr;</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-5xl mx-auto leading-[1.12]">
          Automate Your API <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400 bg-clip-text text-transparent">
            Documentation & Testing
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
          The autonomous developer platform powered by Amazon Bedrock. When you push code, Bedrock background agents decompile AST route changes, generate live OpenAPI 3.1 specs, and synthesize full Playwright integration tests directly in your CI/CD pipeline.
        </p>

        {/* Hero CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-600/30 hover:bg-indigo-500 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            <span>Start Free with GitHub</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-7 py-3.5 text-base font-semibold text-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all duration-200"
          >
            <Terminal className="h-4 w-4 text-indigo-400" />
            <span>Explore Live Dashboard</span>
          </Link>
        </div>

        {/* Quick Highlights */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-medium text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span>Zero AST annotations required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span>Amazon Bedrock (Claude 3.5 Sonnet)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span>Built for AWS PrivateLink & Zero Model Training</span>
          </div>
        </div>

        {/* Live Code Transformation Demo */}
        <div id="specs-demo" className="mt-16 sm:mt-20 text-left">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                Interactive Spec Transformation
              </span>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Zero Config &bull; TypeScript / Python / Go Support
            </span>
          </div>
          <CodeComparisonDemo />
        </div>
      </section>

      {/* Enterprise Architecture Map Section */}
      <section id="architecture" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20 mb-3">
            <Cpu className="h-3.5 w-3.5" />
            AWS Serverless Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Enterprise AWS Architecture Map
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Click on any pipeline node below to explore its serverless specifications, throughput, and cryptographic verification flow.
          </p>
        </div>

        <ArchitectureMap />
      </section>

      {/* Core Features Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-400 border border-purple-500/20 mb-3">
            <Layers className="h-3.5 w-3.5" />
            Designed for Modern Microservices
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Autonomous Developer Capabilities
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Never write manual Swagger schemas or out-of-date integration tests again.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 hover:border-indigo-500/40 hover:bg-slate-900/90 transition-all duration-300 glass-panel-hover flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 mb-6">
                <Workflow className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Continuous Specifications
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Our AST engine parses route definitions across FastAPI, Next.js, Express, Go Fiber, and Spring Boot. Specs are continuously synced to OpenAPI 3.1, Postman Collections, and S3 vaults with zero manual annotations.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-slate-800 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                Automatic Route Drift Detection
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                OpenAPI 3.1 & Postman 2.1 Bundles
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                Versioned S3 Artifact Archival
              </li>
            </ul>
          </div>

          {/* Feature 2 */}
          <div className="rounded-2xl border border-indigo-500/30 bg-gradient-to-b from-indigo-950/40 to-slate-900/70 p-8 shadow-xl shadow-indigo-500/10 hover:border-indigo-500/60 transition-all duration-300 glass-panel-hover flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-lg mb-6">
                <Bot className="h-6 w-6" />
              </div>
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xl font-bold text-white">
                  Agentic Test Generation
                </h3>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300 uppercase">
                  Amazon Bedrock
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Claude 3.5 Sonnet on Amazon Bedrock infers edge cases, authentication matrices, payload boundaries, and race conditions. Instantly compiles Jest, Playwright, and PyTest suites that run before merge.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-indigo-900/50 text-xs text-slate-200 font-mono">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-cyan-400" />
                100% Boundary & Schema Assertions
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-cyan-400" />
                Automated Mock Payload Synthesis
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-cyan-400" />
                GitHub PR Check Merge Blocker
              </li>
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 hover:border-emerald-500/40 hover:bg-slate-900/90 transition-all duration-300 glass-panel-hover flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 mb-6">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                AWS Native Security
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                Built strictly for regulated enterprise security standards. All Bedrock inference takes place in VPC private subnets without retention or LLM retraining. Encrypted via AWS KMS with custom CMKs.
              </p>
            </div>
            <ul className="space-y-2.5 pt-4 border-t border-slate-800 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                Zero Customer Data Model Training
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                AWS IAM Cross-Account Role Assume
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                Built for AWS PrivateLink &amp; least-privilege IAM
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Live System Activity Feed Component on Marketing Page */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-xl font-bold text-white">
              Real-Time CI/CD Orchestration Stream
            </h3>
            <p className="text-xs text-slate-400">
              Live telemetry of autonomous agents processing route changes across enterprise repos.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <span>Open in Dashboard</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <LiveActivityFeed limit={4} showControls={true} />
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20 mb-3">
            <Zap className="h-3.5 w-3.5" />
            Transparent Developer Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Predictable Plans for Modern Engineering Teams
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Start free with GitHub. Scale seamlessly as your route trees and microservices expand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Plan 1: Developer Hobby */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="text-xs font-mono font-semibold uppercase text-slate-400 mb-2">Hobby Developer</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-extrabold text-white">$0</span>
                <span className="text-xs text-slate-400">/ forever free</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Perfect for independent developers and side-projects requiring automatic OpenAPI generation.
              </p>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Up to 2 connected repositories</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>100 endpoints tracked</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Claude 3.5 Haiku AST parser</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>OpenAPI 3.1 & Postman export</span>
                </li>
              </ul>
            </div>
            <Link
              href="/signup"
              className="mt-8 block w-full text-center rounded-xl border border-slate-700 bg-slate-800/80 py-3 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Start Free
            </Link>
          </div>

          {/* Plan 2: Pro (Featured) */}
          <div className="rounded-2xl border-2 border-indigo-500 bg-gradient-to-b from-indigo-950/40 to-slate-900/80 p-8 shadow-2xl shadow-indigo-500/20 flex flex-col justify-between relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wider shadow-md">
              Most Popular
            </div>
            <div>
              <div className="text-xs font-mono font-semibold uppercase text-indigo-400 mb-2">Team Pro</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-extrabold text-white">$49</span>
                <span className="text-xs text-slate-400">/ team / month</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed mb-6">
                For fast-shipping product teams automating regression testing and PR contract blocking.
              </p>
              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  <span>Up to 15 connected repositories</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  <span>Unlimited endpoints tracked</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  <span>Claude 3.5 Sonnet Reasoning Engine</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  <span>Automated Playwright & Jest generation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  <span>GitHub PR Checks Bot Merge Blocker</span>
                </li>
              </ul>
            </div>
            <Link
              href="/signup"
              className="mt-8 block w-full text-center rounded-xl bg-indigo-600 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/40 hover:bg-indigo-500 transition-colors"
            >
              Start 14-Day Free Trial
            </Link>
          </div>

          {/* Plan 3: Enterprise */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 flex flex-col justify-between hover:border-slate-700 transition-all">
            <div>
              <div className="text-xs font-mono font-semibold uppercase text-slate-400 mb-2">Enterprise Custom</div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-extrabold text-white">Custom</span>
                <span className="text-xs text-slate-400">/ annual billing</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Regulated microservices requiring self-hosted VPC agents, custom CMKs, and dedicated SLA support.
              </p>
              <ul className="space-y-3 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Unlimited repositories & microservices</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Dedicated VPC PrivateLink deployment</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Custom KMS CMK Encryption Keys</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>AWS PrivateLink &amp; least-privilege IAM</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>99.99% Uptime SLA & 24/7 Dedicated Support</span>
                </li>
              </ul>
            </div>
            <a
              href="mailto:muffasirkhan@docupulse.tech?subject=Enterprise%20Inquiry%20-%20DocuPulse"
              className="mt-8 block w-full text-center rounded-xl border border-slate-700 bg-slate-800/80 py-3 text-xs font-semibold text-white hover:bg-slate-700 transition-colors"
            >
              Contact Enterprise Sales
            </a>
          </div>
        </div>
      </section>

      {/* Security & Compliance Callout */}
      <section id="security" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 h-64 w-64 rounded-full bg-indigo-600/10 blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20 mb-4">
                <Lock className="h-3.5 w-3.5" />
                Enterprise-Grade Isolation
              </div>
              <h2 className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
                Your source code never leaves your AWS boundary
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                DocuPulse deploys via AWS IAM Role assumption or self-hosted VPC agents. No source code is stored on external servers. Amazon Bedrock foundation models are queried over AWS PrivateLink with KMS customer-managed keys.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
                <div className="rounded-lg bg-slate-950/80 px-3.5 py-2 border border-slate-800 flex items-center gap-2">
                  <CheckCheck className="h-4 w-4 text-emerald-400" />
                  <span>AWS PrivateLink VPC</span>
                </div>
                <div className="rounded-lg bg-slate-950/80 px-3.5 py-2 border border-slate-800 flex items-center gap-2">
                  <CheckCheck className="h-4 w-4 text-emerald-400" />
                  <span>KMS SSE-256 CMK</span>
                </div>
                <div className="rounded-lg bg-slate-950/80 px-3.5 py-2 border border-slate-800 flex items-center gap-2">
                  <CheckCheck className="h-4 w-4 text-emerald-400" />
                  <span>Role-Based RBAC</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/90 p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-mono pb-3 border-b border-slate-800 text-slate-400">
                <span>AWS IAM POLICY VERIFICATION</span>
                <span className="text-emerald-400 font-semibold">VALIDATED</span>
              </div>
              <div className="space-y-2 text-xs font-mono text-slate-300">
                <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                  <span className="text-indigo-400 font-semibold">Action:</span> bedrock:InvokeModel
                  <br />
                  <span className="text-indigo-400 font-semibold">Resource:</span> arn:aws:bedrock:us-east-1::foundation-model/anthropic.claude-3-5-sonnet
                </div>
                <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                  <span className="text-indigo-400 font-semibold">Action:</span> s3:PutObject, s3:GetObject
                  <br />
                  <span className="text-indigo-400 font-semibold">Resource:</span> arn:aws:s3:::docupulse-specs-*/*
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                Strict least-privilege policy template automatically generated in AWS CloudFormation format during onboarding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/80 via-slate-900/90 to-indigo-950/80 p-10 sm:p-16 relative shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Stop writing Swagger specs manually. <br />
            <span className="text-indigo-400">Start shipping reliable APIs today.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Connect your first repository in 60 seconds with GitHub or GitLab. No credit card required.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/signup"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-indigo-600/40 hover:bg-indigo-500 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span>Get Started Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-8 py-3.5 text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              <span>Sign In to Existing Account</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate Footer with muffasirkhan@docupulse.tech */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="text-lg font-bold text-white">
                Docu<span className="text-indigo-400">Pulse</span>
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Autonomous developer platform for API documentation & integration testing powered by Amazon Bedrock.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2 font-mono text-slate-300">
              <Mail className="h-4 w-4 text-indigo-400" />
              <span>Contact:</span>
              <a
                href="mailto:muffasirkhan@docupulse.tech"
                className="text-indigo-400 hover:underline hover:text-indigo-300"
              >
                muffasirkhan@docupulse.tech
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/login" className="hover:text-white transition-colors">
                Sign In
              </Link>
              <Link href="/signup" className="hover:text-white transition-colors">
                Create Account
              </Link>
              <Link href="/dashboard" className="hover:text-white transition-colors">
                Dashboard
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} DocuPulse Inc. All rights reserved. Powered by Amazon Bedrock.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">Built for AWS PrivateLink</span>
            <span className="text-slate-400">&bull;</span>
            <span className="text-slate-400">Least-Privilege IAM</span>
            <span className="text-slate-400">&bull;</span>
            <span className="text-indigo-400 font-semibold">Powered by Amazon Bedrock</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
