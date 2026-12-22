import { NextRequest, NextResponse } from 'next/server';
import { resolveConsole } from '@/lib/titan/server';
import { verifiedSession } from '@/lib/auth/verified-session';

// GET /api/bff/titan/console — the enterprise console (Titan charter, draft).
// Titan is the Enterprise OS: it coordinates the org (identity, team/roles,
// operations) and orchestrates the OWNING apps. Proxies the caller's OWN
// organization from the backend (identity from the signed session token
// server-side — NEVER a param, P6): org profile + verification (Zone), team + roles
// (tec-auth), and the module map. Returns source:'live'; falls back to the curated
// definitional catalog (org/team null) if the backend is unreachable — never a fabricated org (C-135 §4). Titan never owns
// funds/commerce/assets/verification. NEW-A: gateway URL is server-only.
export async function GET(req: NextRequest) {
  const who = await verifiedSession(req.cookies);
  const { org, team, modules, source } = await resolveConsole(who);
  return NextResponse.json(
    { source, org, team, modules },
    { headers: { 'Cache-Control': 'private, max-age=60' } },
  );
}
