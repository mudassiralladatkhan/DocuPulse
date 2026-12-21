"use client";

import React, { useState } from "react";
import { 
  GitBranch, 
  Network, 
  Cpu, 
  Bot, 
  Database, 
  CheckCircle2, 
  ShieldAlert, 
  Zap, 
  ArrowRight, 
  Play, 
  Sparkles,
  Server,
  KeyRound,
  FileCode2,
  Lock
} from "lucide-react";
import { enterpriseArchitectureNodes } from "@/lib/mock-data";

export function ArchitectureMap() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("bedrock");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(-1);

  const selectedNode = enterpriseArchitectureNodes.find(
    (n) => n.id === selectedNodeId
  ) || enterpriseArchitectureNodes[2];

  const handleSimulatePush = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveStep(0);

    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= enterpriseArchitectureNodes.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setIsSimulating(false);
            setActiveStep(-1);
          }, 1200);
          return prev;
        }
        return prev + 1;
      });
    }, 900);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "GitBranch":
        return <GitBranch className="h-5 w-5" />;
      case "Network":
        return <Network className="h-5 w-5" />;
      case "Cpu":
        return <Cpu className="h-5 w-5" />;
      case "Bot":
        return <Bot className="h-5 w-5" />;
      case "Database":
        return <Database className="h-5 w-5" />;
      case "CheckCircle2":
        return <CheckCircle2 className="h-5 w-5" />;
      default:
        return <Zap className="h-5 w-5" />;
    }
  };

  return (
    <div className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 md:p-10 backdrop-blur-xl shadow-2xl overflow-hidden">
      {/* Top Background decorative glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-indigo-600/20 blur-[100px] pointer-events-none" />

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-800/80">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20 mb-2">
            <Zap className="h-3.5 w-3.5" />
            Zero-Maintenance Serverless Pipeline
          </div>
          <h3 className="text-2xl font-bold text-white tracking-tight">
            Enterprise AWS Integration Pipeline
          </h3>
          <p className="text-sm text-slate-400 mt-1 max-w-xl">
            Autonomous end-to-end documentation orchestration natively powered by Amazon Bedrock, AWS Lambda, API Gateway, and S3.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulatePush}
            disabled={isSimulating}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
              isSimulating
                ? "bg-indigo-600/40 text-indigo-200 cursor-not-allowed border border-indigo-500/40"
                : "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 active:scale-95"
            }`}
          >
            <Play className={`h-3.5 w-3.5 ${isSimulating ? "animate-spin" : "fill-current"}`} />
            {isSimulating ? `Processing Step ${activeStep + 1}/6...` : "Simulate Git Push"}
          </button>
        </div>
      </div>

      {/* Interactive Architecture Flow Diagram */}
      <div className="my-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 relative">
          {enterpriseArchitectureNodes.map((node, index) => {
            const isSelected = selectedNodeId === node.id;
            const isStepActive = isSimulating && activeStep === index;
            const isStepPassed = isSimulating && activeStep > index;

            return (
              <div
                key={node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`group relative flex flex-col justify-between rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                  isSelected
                    ? "bg-slate-800/90 border-2 border-indigo-500 shadow-xl shadow-indigo-500/20 translate-y-[-2px]"
                    : "bg-slate-900/80 border border-slate-800 hover:border-slate-700 hover:bg-slate-850"
                } ${isStepActive ? "ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-950 scale-105" : ""}`}
              >
                {/* Simulated pulse beacon */}
                {isStepActive && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-cyan-500"></span>
                  </span>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${node.color} text-white shadow-md`}
                    >
                      {getIcon(node.icon)}
                    </div>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Step {index + 1}
                    </span>
                  </div>

                  <h4 className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {node.title.replace(/^\d+\.\s*/, "")}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                    {node.category}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    {node.status.split(" ")[0]}
                  </span>
                  <span className="text-[10px] text-slate-500 group-hover:text-slate-300">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Detailed Inspector Panel */}
      <div className="rounded-xl border border-indigo-900/50 bg-slate-950/80 p-5 md:p-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${selectedNode.color} text-white shadow-lg`}
            >
              {getIcon(selectedNode.icon)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-lg font-bold text-white">
                  {selectedNode.title}
                </h4>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-xs font-semibold text-indigo-300 border border-indigo-500/30">
                  {selectedNode.badge}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400 mt-0.5">
                AWS Stack Binding: <span className="text-indigo-400">{selectedNode.awsEquivalent}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-lg bg-slate-900 px-3 py-1.5 border border-slate-800 text-xs">
              <span className="text-slate-500 block text-[10px]">THROUGHPUT</span>
              <span className="font-mono font-semibold text-slate-200">{selectedNode.throughput}</span>
            </div>
            <div className="rounded-lg bg-slate-900 px-3 py-1.5 border border-slate-800 text-xs">
              <span className="text-slate-500 block text-[10px]">HEALTH</span>
              <span className="font-mono font-semibold text-emerald-400">{selectedNode.status}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-2">
          <div className="md:col-span-2 space-y-3">
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedNode.description}
            </p>
            <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-3 text-xs font-mono text-slate-300 space-y-1">
              <div className="text-indigo-400 font-semibold mb-1 flex items-center gap-1.5">
                <FileCode2 className="h-3.5 w-3.5" />
                AWS CloudFormation / CDK Infrastructure Spec:
              </div>
              <div className="text-slate-400">
                Type: <span className="text-amber-300">{`"AWS::${selectedNode.id === 'bedrock' ? 'Bedrock::Agent' : selectedNode.id === 'lambda' ? 'Lambda::Function' : selectedNode.id === 's3' ? 'S3::Bucket' : selectedNode.id === 'github' ? 'CodeStarConnections::Connection' : selectedNode.id === 'cicd' ? 'Events::Rule' : 'ApiGatewayV2::Api'}"`}</span>
              </div>
              <div className="text-slate-400">
                SecurityPolicy: <span className="text-emerald-300">"TLS_1_3_STRICT"</span> | Encryption: <span className="text-emerald-300">"AWS_KMS_CMK"</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-indigo-950/20 border border-indigo-500/20 p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300 mb-2">
                <Lock className="h-3.5 w-3.5 text-indigo-400" />
                Zero-Trust IAM Policy
              </div>
              <p className="text-[11px] text-slate-400 leading-normal">
                Scoped with principle of least privilege. Bedrock foundation models execute within your VPC without customer data training.
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-indigo-900/40 flex items-center justify-between text-[11px] text-indigo-400">
              <span>AWS PrivateLink</span>
              <span>Least-Privilege IAM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
