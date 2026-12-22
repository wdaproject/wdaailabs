import { NextResponse } from 'next/server';
import { getBackendConfig } from '@/lib/api/client';

/**
 * Lightweight frontend health endpoint.
 * Never returns secrets, API keys, or internal URLs.
 */
export function GET() {
  const config = getBackendConfig();
  return NextResponse.json({
    service: 'wdaailabs-frontend',
    status: 'ok',
    mode: config.configured ? 'backend-configured' : 'standalone-preview',
    backendType: config.backendType,
  });
}
