/**
 * Backend-agnostic server-side API client stub for WDA AI Labs.
 *
 * Compatible with EITHER:
 *   - Python Django + Django REST Framework (WDA_AI_BACKEND_TYPE="django")
 *   - Node.js + Express.js (WDA_AI_BACKEND_TYPE="express")
 *
 * SECURITY RULE:
 *   Only import this module inside Server Components, Route Handlers, or Server Actions.
 *   Do NOT pass provider API keys or database credentials to browser components.
 */

export type BackendKind = 'django' | 'express';

export interface BackendHealthStatus {
  configured: boolean;
  backendType: BackendKind;
  reachable: boolean;
  message: string;
}

export function getBackendConfig() {
  const baseUrl = process.env.WDA_AI_BACKEND_URL ?? '';
  const rawType = (process.env.WDA_AI_BACKEND_TYPE ?? 'django').toLowerCase();
  const backendType: BackendKind = rawType === 'express' ? 'express' : 'django';

  return {
    baseUrl: baseUrl.replace(/\/+$/, ''),
    backendType,
    configured: Boolean(baseUrl),
  };
}

export async function probeBackendHealth(): Promise<BackendHealthStatus> {
  const config = getBackendConfig();
  if (!config.configured) {
    return {
      configured: false,
      backendType: config.backendType,
      reachable: false,
      message: 'Standalone frontend preview mode — no external backend URL configured.',
    };
  }

  try {
    const res = await fetch(`${config.baseUrl}/health/`, {
      method: 'GET',
      cache: 'no-store',
      signal: AbortSignal.timeout(3000),
    });
    return {
      configured: true,
      backendType: config.backendType,
      reachable: res.ok,
      message: res.ok
        ? `Connected to ${config.backendType} backend.`
        : `Backend responded with status ${res.status}.`,
    };
  } catch {
    return {
      configured: true,
      backendType: config.backendType,
      reachable: false,
      message: 'Configured backend URL is currently unreachable.',
    };
  }
}

/**
 * Planned endpoint map — keeps route conventions consistent across Django DRF
 * and Express.js implementations.
 */
export const PLANNED_API_ENDPOINTS = {
  projects: '/projects/',
  articles: '/articles/',
  models: '/models/',
  experiments: '/experiments/',
  chatbots: '/chatbots/',
  llmInvoke: '/llm/invoke/', // Server-side proxy only
  agentApprovals: '/agents/approvals/', // Private authenticated route
  datasets: '/datasets/',
} as const;
