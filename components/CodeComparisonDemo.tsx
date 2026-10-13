"use client";

import React, { useState } from "react";
import { 
  Code2, 
  FileJson, 
  CheckCircle, 
  Sparkles, 
  Copy, 
  Check, 
  Bot, 
  Play,
  Terminal,
  ShieldCheck
} from "lucide-react";

export function CodeComparisonDemo() {
  const [activeTab, setActiveTab] = useState<"source" | "openapi" | "test">("openapi");
  const [copied, setCopied] = useState(false);

  const sourceCode = `// src/routes/billing.ts (Developer pushes commit)
import { Router, Request, Response } from 'express';
import { z } from 'zod';

export const billingRouter = Router();

const InvoiceCreateSchema = z.object({
  customerId: z.string().uuid(),
  amountCents: z.number().int().positive(),
  currency: z.enum(['USD', 'EUR', 'GBP']),
  autoCollect: z.boolean().default(true),
  metadata: z.record(z.string()).optional()
});

/**
 * @docupulse-tracked
 */
billingRouter.post('/invoices/create', async (req: Request, res: Response) => {
  const payload = InvoiceCreateSchema.parse(req.body);
  const invoice = await stripeClient.invoices.create(payload);
  return res.status(201).json({
    success: true,
    invoiceId: invoice.id,
    paymentStatus: invoice.status
  });
});`;

  const openApiSpec = `{
  "openapi": "3.1.0",
  "info": {
    "title": "Billing & Invoicing Microservice",
    "version": "2.4.0",
    "x-generator": "Anthropic Claude 3.5 Sonnet (api.anthropic.com/v1/messages)"
  },
  "paths": {
    "/api/v1/invoices/create": {
      "post": {
        "summary": "Create automated customer invoice",
        "operationId": "createInvoice",
        "tags": ["Billing", "Stripe"],
        "security": [{ "BearerAuth": ["billing:write"] }],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "required": ["customerId", "amountCents", "currency"],
                "properties": {
                  "customerId": { "type": "string", "format": "uuid" },
                  "amountCents": { "type": "integer", "minimum": 1, "example": 9900 },
                  "currency": { "type": "string", "enum": ["USD", "EUR", "GBP"] },
                  "autoCollect": { "type": "boolean", "default": true }
                }
              }
            }
          }
        },
        "responses": {
          "201": {
            "description": "Invoice created successfully",
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "success": { "type": "boolean", "example": true },
                    "invoiceId": { "type": "string", "example": "in_1Ot984Z" },
                    "paymentStatus": { "type": "string", "example": "open" }
                  }
                }
              }
            }
          },
          "400": { "description": "Validation failure via Zod AST" }
        }
      }
    }
  }
}`;

  const generatedTest = `// tests/integration/invoices.spec.ts
// Synthesized by DocuPulse Agent via Anthropic Claude 3.5 Sonnet
import { test, expect } from '@playwright/test';

test.describe('API Contract Verification: POST /api/v1/invoices/create', () => {
  const API_ENDPOINT = process.env.API_GATEWAY_URL + '/api/v1/invoices/create';

  test('201 Created: Dispatches valid invoice with UUID customer', async ({ request }) => {
    const res = await request.post(API_ENDPOINT, {
      headers: {
        'Authorization': 'Bearer ' + process.env.TEST_JWT_TOKEN,
        'Content-Type': 'application/json'
      },
      data: {
        customerId: 'a3bb189e-8bf9-3888-9912-004711e2f3a1',
        amountCents: 4900,
        currency: 'USD',
        autoCollect: true
      }
    });

    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.invoiceId).toMatch(/^in_/);
  });

  test('400 Bad Request: Fails immediately when amountCents is negative', async ({ request }) => {
    const res = await request.post(API_ENDPOINT, {
      headers: { 'Authorization': 'Bearer ' + process.env.TEST_JWT_TOKEN },
      data: {
        customerId: 'a3bb189e-8bf9-3888-9912-004711e2f3a1',
        amountCents: -500,
        currency: 'USD'
      }
    });

    expect(res.status()).toBe(400);
  });
});`;

  const activeContent =
    activeTab === "source"
      ? sourceCode
      : activeTab === "openapi"
      ? openApiSpec
      : generatedTest;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-xl overflow-hidden shadow-2xl">
      {/* Code window chrome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/90 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-rose-500/80" />
            <div className="h-3 w-3 rounded-full bg-amber-500/80" />
            <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono text-slate-400">
            docupulse-ai-agent // bedrock-runner.ts
          </span>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center rounded-lg bg-slate-900 p-1 border border-slate-800">
          <button
            onClick={() => setActiveTab("source")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "source"
                ? "bg-slate-800 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Code2 className="h-3.5 w-3.5 text-indigo-400" />
            1. Git Push (Source)
          </button>
          <button
            onClick={() => setActiveTab("openapi")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "openapi"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileJson className="h-3.5 w-3.5" />
            2. Bedrock OpenAPI 3.1
          </button>
          <button
            onClick={() => setActiveTab("test")}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              activeTab === "test"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            3. Synthesized Tests
          </button>
        </div>

        <button
          onClick={handleCopy}
          className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/60 border border-slate-700/60"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      {/* Code Area */}
      <div className="relative p-4 sm:p-6 bg-slate-950/60 overflow-x-auto">
        <div className="flex items-center justify-between mb-3 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-indigo-400" />
            <span>
              {activeTab === "source"
                ? "Developer commit input: routes/billing.ts"
                : activeTab === "openapi"
                ? "Anthropic Claude 3.5 Sonnet Output: Generated OpenAPI 3.1.0 JSON"
                : "Anthropic Claude 3.5 Sonnet Output: Playwright TypeScript Test Suite"}
            </span>
          </div>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Verified Claude 3.5 Contract
          </span>
        </div>

        <pre className="text-xs sm:text-sm font-mono leading-relaxed text-slate-200">
          <code>{activeContent}</code>
        </pre>
      </div>
    </div>
  );
}
