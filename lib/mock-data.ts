export interface Repository {
  id: string;
  name: string;
  provider: "github" | "gitlab";
  branch: string;
  endpointsCount: number;
  lastSynced: string;
  status: "synced" | "syncing" | "failed" | "pending";
  testCoverage: number;
  framework: "FastAPI" | "Next.js" | "Express" | "Go Fiber" | "Spring Boot";
  bedrockModel: string;
  autoPrEnabled: boolean;
  webhookStatus: "active" | "inactive";
  recentCommit: {
    hash: string;
    message: string;
    author: string;
    timestamp: string;
  };
}

export interface EndpointSpec {
  id: string;
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  summary: string;
  repositoryId: string;
  repositoryName: string;
  version: string;
  authRequired: boolean;
  status: "verified" | "drift_detected" | "draft";
  tags: string[];
  latencyP99: string;
  requestBodySchema?: string;
  responseSchema?: string;
  lastUpdated: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  repo: string;
  branch: string;
  event: "AST_PARSING" | "SPEC_GENERATED" | "TESTS_SYNTHESIZED" | "S3_PUBLISHED" | "CI_VERIFIED";
  message: string;
  awsService: "Amazon Bedrock" | "AWS Lambda" | "Amazon S3" | "API Gateway";
  status: "success" | "in_progress" | "warning";
  tokensUsed?: number;
  durationMs?: number;
}

export interface TestSuite {
  id: string;
  name: string;
  repositoryName: string;
  targetEndpoint: string;
  status: "passed" | "failed" | "running";
  testsCount: number;
  assertionsPassed: number;
  durationMs: number;
  lastRun: string;
  codeSnippet: string;
  coverageDelta: string;
}

export interface SystemMetrics {
  totalEndpoints: number;
  activeRepositories: number;
  syncRatePercentage: number;
  averageTestCoverage: number;
  weeklyGenerations: number;
  bedrockTokensConsumed: string;
  lambdaExecutionsToday: number;
  s3SpecStorageMb: number;
}

export const initialMetrics: SystemMetrics = {
  totalEndpoints: 1428,
  activeRepositories: 18,
  syncRatePercentage: 99.4,
  averageTestCoverage: 94.8,
  weeklyGenerations: 432,
  bedrockTokensConsumed: "3.42M",
  lambdaExecutionsToday: 18940,
  s3SpecStorageMb: 142.5,
};

export const initialRepositories: Repository[] = [
  {
    id: "repo-1",
    name: "acme-corp/payment-service",
    provider: "github",
    branch: "main",
    endpointsCount: 42,
    lastSynced: "2 minutes ago",
    status: "synced",
    testCoverage: 98.2,
    framework: "Go Fiber",
    bedrockModel: "claude-3-5-sonnet-20241022",
    autoPrEnabled: true,
    webhookStatus: "active",
    recentCommit: {
      hash: "8f2a1b9",
      message: "feat: add stripe checkout webhook handler with HMAC SHA256",
      author: "alex.chen",
      timestamp: "2 mins ago",
    },
  },
  {
    id: "repo-2",
    name: "acme-corp/user-identity-api",
    provider: "github",
    branch: "release/v2.4",
    endpointsCount: 88,
    lastSynced: "14 minutes ago",
    status: "synced",
    testCoverage: 96.5,
    framework: "FastAPI",
    bedrockModel: "claude-3-5-sonnet-20241022",
    autoPrEnabled: true,
    webhookStatus: "active",
    recentCommit: {
      hash: "c349e10",
      message: "refactor: update OAuth2 token introspection schema",
      author: "sarah.dev",
      timestamp: "14 mins ago",
    },
  },
  {
    id: "repo-3",
    name: "acme-corp/inventory-gateway",
    provider: "gitlab",
    branch: "main",
    endpointsCount: 114,
    lastSynced: "1 hour ago",
    status: "synced",
    testCoverage: 91.0,
    framework: "Next.js",
    bedrockModel: "claude-3-5-haiku-20241022",
    autoPrEnabled: false,
    webhookStatus: "active",
    recentCommit: {
      hash: "991e0a2",
      message: "fix: add idempotency key header validation to batch warehouse transfer",
      author: "devops-bot",
      timestamp: "1 hr ago",
    },
  },
  {
    id: "repo-4",
    name: "acme-corp/analytics-collector",
    provider: "github",
    branch: "staging",
    endpointsCount: 29,
    lastSynced: "Just now",
    status: "syncing",
    testCoverage: 89.4,
    framework: "Express",
    bedrockModel: "claude-3-5-sonnet-20241022",
    autoPrEnabled: true,
    webhookStatus: "active",
    recentCommit: {
      hash: "45f099c",
      message: "feat: telemetry ingestion pipeline for telemetry v3 payload",
      author: "muffasir",
      timestamp: "Just now",
    },
  },
  {
    id: "repo-5",
    name: "acme-corp/notification-engine",
    provider: "github",
    branch: "main",
    endpointsCount: 36,
    lastSynced: "3 hours ago",
    status: "synced",
    testCoverage: 95.1,
    framework: "Spring Boot",
    bedrockModel: "claude-3-5-sonnet-20241022",
    autoPrEnabled: true,
    webhookStatus: "active",
    recentCommit: {
      hash: "11a0ff3",
      message: "feat: dispatch FCM push tokens for multitenant notification channel",
      author: "elena.k",
      timestamp: "3 hrs ago",
    },
  },
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: "log-1",
    timestamp: "12:56:42 UTC",
    repo: "acme-corp/analytics-collector",
    branch: "staging",
    event: "AST_PARSING",
    message: "Analyzing TypeScript AST in routes/telemetry.ts - Found 2 new route decorators",
    awsService: "AWS Lambda",
    status: "in_progress",
    durationMs: 340,
  },
  {
    id: "log-2",
    timestamp: "12:56:39 UTC",
    repo: "acme-corp/payment-service",
    branch: "main",
    event: "SPEC_GENERATED",
    message: "Amazon Bedrock (Claude 3.5 Sonnet) generated OpenAPI 3.1 schema for POST /api/v1/payments/stripe/webhook",
    awsService: "Amazon Bedrock",
    status: "success",
    tokensUsed: 1420,
    durationMs: 620,
  },
  {
    id: "log-3",
    timestamp: "12:56:30 UTC",
    repo: "acme-corp/payment-service",
    branch: "main",
    event: "TESTS_SYNTHESIZED",
    message: "Amazon Bedrock synthesized 6 Playwright & Jest e2e integration test cases with mock signatures",
    awsService: "Amazon Bedrock",
    status: "success",
    tokensUsed: 2180,
    durationMs: 940,
  },
  {
    id: "log-4",
    timestamp: "12:56:22 UTC",
    repo: "acme-corp/payment-service",
    branch: "main",
    event: "S3_PUBLISHED",
    message: "Uploaded versioned OpenAPI bundle to s3://docupulse-specs-prod/payment-service/v2.1.0.json",
    awsService: "Amazon S3",
    status: "success",
    durationMs: 88,
  },
  {
    id: "log-5",
    timestamp: "12:56:15 UTC",
    repo: "acme-corp/payment-service",
    branch: "main",
    event: "CI_VERIFIED",
    message: "GitHub PR Check passed: 100% route contract parity verified against staging environment",
    awsService: "API Gateway",
    status: "success",
    durationMs: 2100,
  },
  {
    id: "log-6",
    timestamp: "12:54:10 UTC",
    repo: "acme-corp/user-identity-api",
    branch: "release/v2.4",
    event: "SPEC_GENERATED",
    message: "Synchronized OAuth2 scopes definition into Postman Collection 2.1 JSON via Amazon Bedrock",
    awsService: "Amazon Bedrock",
    status: "success",
    tokensUsed: 890,
    durationMs: 410,
  },
];

export const initialEndpoints: EndpointSpec[] = [
  {
    id: "ep-1",
    path: "/api/v1/payments/stripe/webhook",
    method: "POST",
    summary: "Ingests Stripe asynchronous webhook events and verifies HMAC signatures",
    repositoryId: "repo-1",
    repositoryName: "acme-corp/payment-service",
    version: "v2.1.0",
    authRequired: true,
    status: "verified",
    tags: ["Payments", "Webhooks", "Stripe"],
    latencyP99: "42ms",
    lastUpdated: "2 mins ago",
    requestBodySchema: `{
  "type": "object",
  "required": ["id", "type", "data"],
  "properties": {
    "id": { "type": "string", "example": "evt_1Nt8kY2eZvKYlo2C0" },
    "type": { "type": "string", "enum": ["payment_intent.succeeded", "charge.refunded"] },
    "data": {
      "type": "object",
      "properties": {
        "object": { "type": "object", "properties": { "amount": { "type": "integer" } } }
      }
    }
  }
}`,
    responseSchema: `{
  "status": 200,
  "description": "Webhook received successfully",
  "content": {
    "application/json": {
      "schema": {
        "type": "object",
        "properties": { "received": { "type": "boolean", "example": true } }
      }
    }
  }
}`,
  },
  {
    id: "ep-2",
    path: "/api/v2/oauth/token/introspect",
    method: "POST",
    summary: "RFC 7662 OAuth 2.0 Token Introspection for internal microservices",
    repositoryId: "repo-2",
    repositoryName: "acme-corp/user-identity-api",
    version: "v2.4.1",
    authRequired: true,
    status: "verified",
    tags: ["Auth", "OAuth2", "Security"],
    latencyP99: "18ms",
    lastUpdated: "14 mins ago",
    requestBodySchema: `{
  "token": "string (JWT)",
  "token_type_hint": "access_token"
}`,
    responseSchema: `{
  "active": true,
  "scope": "read:billing write:invoices",
  "client_id": "client_9948",
  "exp": 1723632940
}`,
  },
  {
    id: "ep-3",
    path: "/api/v1/inventory/batch-transfer",
    method: "PUT",
    summary: "Executes atomic warehouse SKU transfer across geographical hubs",
    repositoryId: "repo-3",
    repositoryName: "acme-corp/inventory-gateway",
    version: "v1.8.0",
    authRequired: true,
    status: "drift_detected",
    tags: ["Inventory", "Logistics"],
    latencyP99: "115ms",
    lastUpdated: "1 hour ago",
    requestBodySchema: `{
  "source_hub_id": "hub_us_east_1",
  "dest_hub_id": "hub_eu_west_1",
  "items": [{ "sku": "SKU-9901", "quantity": 50 }]
}`,
    responseSchema: `{
  "transfer_id": "trx_8819",
  "status": "PROCESSING",
  "estimated_arrival": "2026-08-16T12:00:00Z"
}`,
  },
  {
    id: "ep-4",
    path: "/api/v3/telemetry/ingest",
    method: "POST",
    summary: "High-throughput stream ingestion for client-side diagnostic metrics",
    repositoryId: "repo-4",
    repositoryName: "acme-corp/analytics-collector",
    version: "v3.0.0-beta",
    authRequired: false,
    status: "draft",
    tags: ["Analytics", "Telemetry"],
    latencyP99: "9ms",
    lastUpdated: "Just now",
    requestBodySchema: `{
  "batch_id": "b_99182",
  "events": [{ "name": "button_click", "timestamp": 1723632900 }]
}`,
    responseSchema: `{
  "accepted": 140,
  "dropped": 0
}`,
  },
  {
    id: "ep-5",
    path: "/api/v1/notifications/push/dispatch",
    method: "POST",
    summary: "Sends multi-channel mobile notifications via APNs and FCM clusters",
    repositoryId: "repo-5",
    repositoryName: "acme-corp/notification-engine",
    version: "v1.2.0",
    authRequired: true,
    status: "verified",
    tags: ["Notifications", "Push"],
    latencyP99: "64ms",
    lastUpdated: "3 hrs ago",
    requestBodySchema: `{
  "recipient_id": "usr_77192",
  "priority": "HIGH",
  "payload": { "title": "Payment Confirmed", "body": "Invoice #4092 has cleared" }
}`,
    responseSchema: `{
  "delivery_id": "dlv_9921820",
  "status": "QUEUED_TO_APNS"
}`,
  },
];

export const initialTestSuites: TestSuite[] = [
  {
    id: "test-1",
    name: "Stripe Webhook Signature & Replay Attack Defense",
    repositoryName: "acme-corp/payment-service",
    targetEndpoint: "POST /api/v1/payments/stripe/webhook",
    status: "passed",
    testsCount: 8,
    assertionsPassed: 24,
    durationMs: 312,
    lastRun: "2 mins ago",
    coverageDelta: "+4.2%",
    codeSnippet: `// Auto-generated by Amazon Bedrock Agent for DocuPulse
import request from 'supertest';
import { generateStripeSignature } from '@/test-utils/crypto';
import { app } from '../src/app';

describe('POST /api/v1/payments/stripe/webhook', () => {
  it('should verify valid HMAC signature and dispatch event', async () => {
    const payload = {
      id: 'evt_test_123',
      type: 'payment_intent.succeeded',
      data: { object: { id: 'pi_3910', amount: 5000 } }
    };
    const signature = generateStripeSignature(payload, process.env.STRIPE_SIGNING_SECRET!);

    const res = await request(app)
      .post('/api/v1/payments/stripe/webhook')
      .set('stripe-signature', signature)
      .send(payload);

    expect(res.status).toBe(200);
    expect(res.body.received).toBe(true);
  });

  it('should reject tampered payload with 401 Unauthorized', async () => {
    const res = await request(app)
      .post('/api/v1/payments/stripe/webhook')
      .set('stripe-signature', 't=170000,v1=invalid_hmac_hash')
      .send({ malicious: true });

    expect(res.status).toBe(401);
  });
});`,
  },
  {
    id: "test-2",
    name: "OAuth2 Token Introspection & Scope Enforcement",
    repositoryName: "acme-corp/user-identity-api",
    targetEndpoint: "POST /api/v2/oauth/token/introspect",
    status: "passed",
    testsCount: 12,
    assertionsPassed: 36,
    durationMs: 245,
    lastRun: "14 mins ago",
    coverageDelta: "+2.1%",
    codeSnippet: `// Auto-generated by Amazon Bedrock Agent
import { test, expect } from '@playwright/test';

test.describe('OAuth 2.0 Introspection Endpoint', () => {
  test('returns active: true with matching scopes for valid JWT', async ({ request }) => {
    const response = await request.post('/api/v2/oauth/token/introspect', {
      headers: {
        'Authorization': 'Bearer \${process.env.INTERNAL_SERVICE_KEY}',
        'Content-Type': 'application/json'
      },
      data: {
        token: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...',
        token_type_hint: 'access_token'
      }
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.active).toBe(true);
    expect(body.scope).toContain('read:billing');
  });
});`,
  },
  {
    id: "test-3",
    name: "Warehouse Batch SKU Transfer Race Condition & Locking",
    repositoryName: "acme-corp/inventory-gateway",
    targetEndpoint: "PUT /api/v1/inventory/batch-transfer",
    status: "failed",
    testsCount: 6,
    assertionsPassed: 5,
    durationMs: 840,
    lastRun: "1 hour ago",
    coverageDelta: "-0.5%",
    codeSnippet: `// Auto-generated by Amazon Bedrock Agent
describe('PUT /api/v1/inventory/batch-transfer', () => {
  it('should prevent negative inventory stock during concurrent transfer requests', async () => {
    const transferReq = {
      source_hub_id: 'hub_us_east_1',
      dest_hub_id: 'hub_eu_west_1',
      items: [{ sku: 'SKU-LIMITED-1', quantity: 100 }]
    };

    // Parallel firing to simulate concurrency race condition
    const [res1, res2] = await Promise.all([
      client.put('/api/v1/inventory/batch-transfer', transferReq),
      client.put('/api/v1/inventory/batch-transfer', transferReq)
    ]);

    expect(res1.status === 200 || res2.status === 200).toBeTruthy();
    expect(res1.status === 409 || res2.status === 409).toBeTruthy();
  });
});`,
  },
];

export const enterpriseArchitectureNodes = [
  {
    id: "github",
    title: "1. Code Push & Webhook",
    category: "Source Control",
    icon: "GitBranch",
    color: "from-blue-500 to-indigo-600",
    description: "GitHub Actions / GitLab CI dispatches AST diff payload whenever engineers merge PRs.",
    awsEquivalent: "AWS CodeCommit / GitHub App Webhook",
    status: "Healthy",
    throughput: "1,240 req/min",
    badge: "CI/CD Trigger",
  },
  {
    id: "apigw",
    title: "2. Amazon API Gateway",
    category: "Ingress & Routing",
    icon: "Network",
    color: "from-indigo-600 to-purple-600",
    description: "Secures webhook ingress with IAM authentication, rate limiting, and mTLS verification.",
    awsEquivalent: "Amazon API Gateway HTTP APIs",
    status: "99.99% Uptime",
    throughput: "8ms avg latency",
    badge: "AWS Native Ingress",
  },
  {
    id: "lambda",
    title: "3. AWS Lambda Orchestrator",
    category: "Serverless Compute",
    icon: "Cpu",
    color: "from-purple-600 to-pink-600",
    description: "Parses route ASTs (TypeScript, Python, Go), extracts JSON schemas, and coordinates Bedrock agents.",
    awsEquivalent: "AWS Lambda Node.js 20.x ARM64",
    status: "Auto-scaled (240 instances)",
    throughput: "340ms execution",
    badge: "Serverless Core",
  },
  {
    id: "bedrock",
    title: "4. Amazon Bedrock Reasoning Engine",
    category: "AI Code Reasoning",
    icon: "Bot",
    color: "from-indigo-600 to-amber-500",
    description: "Claude 3.5 Sonnet on Amazon Bedrock parses route AST trees, extracts Zod/Pydantic schemas, and synthesizes 100% boundary-checked integration tests.",
    awsEquivalent: "Amazon Bedrock Runtime (InvokeModel) + VPC PrivateLink",
    status: "VPC PrivateLink Active",
    throughput: "680ms inference",
    badge: "Amazon Bedrock",
  },
  {
    id: "s3",
    title: "5. Amazon S3 Spec Vault",
    category: "Storage & CDN",
    icon: "Database",
    color: "from-emerald-500 to-cyan-500",
    description: "Stores versioned, encrypted documentation bundles and test artifacts with CloudFront CDN distribution.",
    awsEquivalent: "Amazon S3 Standard + SSE-KMS",
    status: "Encrypted with KMS",
    throughput: "142 GB Stored",
    badge: "Zero Drift Vault",
  },
  {
    id: "cicd",
    title: "6. Pull Request Auto-Comment",
    category: "Verification",
    icon: "CheckCircle2",
    color: "from-cyan-500 to-blue-500",
    description: "Posts contract diffs and test results directly to GitHub PR, blocking breaks before staging.",
    awsEquivalent: "GitHub Checks API + AWS EventBridge",
    status: "0 Breaking Changes",
    throughput: "Instant Bot Response",
    badge: "Automated Merge Guard",
  },
];
