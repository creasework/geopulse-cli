#!/usr/bin/env node
'use strict';
// Zero-dependency CLI for GeoPulse (Creasework — https://geopulse.creasework.com).
// Audits AI-bot robots.txt access, validates & generates /llms.txt, checks JS-free extractability
// & JSON-LD graphs, and compares your site side-by-side against a competitor.

const fs = require('fs');

const DEFAULT_BASE = 'https://geopulse.creasework.com';
const STARTER_URL = `${DEFAULT_BASE}/buy/instant?pack=starter_monthly&ref=github`;
const PRO_URL = `${DEFAULT_BASE}/buy/instant?pack=pro_monthly&ref=github`;
const AGENCY_URL = `${DEFAULT_BASE}/buy/instant?pack=agency_monthly&ref=github`;

function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) {
        flags[k] = next;
        i++;
      } else {
        flags[k] = true;
      }
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

function requireKey(flags) {
  const k = String(flags['api-key'] || process.env.GEOPULSE_API_KEY || '').trim();
  if (!k) {
    console.error('Missing API key. Pass --api-key KEY or set GEOPULSE_API_KEY.');
    console.error('Free key (no signup): geopulse free-key');
    console.error(`Starter €29/mo: ${STARTER_URL}`);
    process.exit(1);
  }
  return k;
}

function printHttpError(status, body, label) {
  let msg = body.slice(0, 240);
  try {
    const j = JSON.parse(body);
    if (j && (j.error || j.message)) msg = j.error || j.message;
  } catch {}
  console.error(`Error (${label}, HTTP ${status}): ${msg}`);
  if (status === 401 || status === 402 || status === 429) {
    console.error(`Upgrade (2 mo free annual): Starter €29/mo ${STARTER_URL} | Pro €79/mo (Compare API) ${PRO_URL}`);
  }
}

async function apiJson(base, path, opts = {}) {
  const res = await fetch(`${base}${path}`, { ...opts, signal: AbortSignal.timeout(35000) });
  const text = await res.text();
  if (!res.ok) {
    printHttpError(res.status, text, path);
    process.exit(1);
  }
  try { return JSON.parse(text); } catch { return { raw: text }; }
}

function pickGeneratedLlmsTxt(data) {
  return data.generated_llms_txt
    || data.llms_txt_generated
    || data.llms_txt?.generated
    || data.pillars?.llms_txt?.generated
    || '';
}

function usage() {
  console.log(`geopulse-cli — AI Search & GEO Readiness Auditor (Creasework)

Usage:
  geopulse free-key                                       Mint a free API key
  geopulse audit <url> [--json]                           Run 7-pillar AI search / GEO audit
  geopulse llms-txt <url> [--out llms.txt]                Auto-generate a ready-to-paste /llms.txt
  geopulse compare <your-url> <competitor-url> [--json]   Side-by-side GEO gap audit (Pro/Agency)
  geopulse account                                        Check remaining quota & active plan

Env:
  GEOPULSE_API_KEY   Your GeoPulse API key
  GEOPULSE_BASE_URL  Override API base URL (default ${DEFAULT_BASE})

Plans (2 mo free annual):
  Starter €29/mo   ${STARTER_URL}
  Pro     €79/mo   ${PRO_URL}
  Agency  €199/mo  ${AGENCY_URL}`);
}

async function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2));
  const cmd = pos[0];
  const base = String(flags.base || process.env.GEOPULSE_BASE_URL || DEFAULT_BASE).replace(/\/+$/, '');

  if (!cmd || cmd === 'help' || flags.help || flags.h) {
    usage();
    return;
  }

  if (cmd === 'free-key') {
    console.log(JSON.stringify(await apiJson(base, '/v1/keys/free', { method: 'POST' }), null, 2));
    return;
  }

  const apiKey = requireKey(flags);
  const authHeaders = {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  };

  if (cmd === 'account') {
    console.log(JSON.stringify(await apiJson(base, '/v1/account', { headers: authHeaders }), null, 2));
    return;
  }

  if (cmd === 'audit') {
    const url = pos[1];
    if (!url) { console.error('Usage: geopulse audit <url> [--json]'); process.exit(1); }
    const data = await apiJson(base, '/v1/audit', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ url }),
    });
    if (flags.json) {
      console.log(JSON.stringify(data, null, 2));
      return;
    }
    console.log(`GeoPulse: ${url} — Grade ${data.grade || '—'} (${data.score ?? '—'}/100)`);
    if (data.report_url) console.log(`Report: ${data.report_url}`);
    const bots = data.bots || data.ai_bots || data.robots?.bots || [];
    if (Array.isArray(bots) && bots.length) {
      const blocked = bots.filter(b => b.allowed === false).map(b => b.bot || b.name);
      console.log(`AI bots blocked: ${blocked.length ? blocked.join(', ') : 'none'}`);
    }
    const llms = data.llms_txt || data.pillars?.llms_txt || data.checks?.llms_txt || {};
    const llmsOk = Boolean(data.llms_txt_exists || data.checks?.llms_txt?.status === 'pass' || llms.ok || llms.valid);
    console.log(`/llms.txt: ${llmsOk ? 'OK' : 'missing/needs work'}`);
    return;
  }

  if (cmd === 'llms-txt') {
    const url = pos[1];
    if (!url) { console.error('Usage: geopulse llms-txt <url> [--out llms.txt]'); process.exit(1); }
    const data = await apiJson(base, '/v1/audit', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ url }),
    });
    const txt = pickGeneratedLlmsTxt(data);
    if (!txt) {
      console.error('No generated /llms.txt returned for this URL. Inspect with: geopulse audit <url> --json');
      process.exit(1);
    }
    if (flags.out) {
      fs.writeFileSync(flags.out, txt.endsWith('\n') ? txt : txt + '\n', 'utf8');
      console.error(`Wrote generated llms.txt to ${flags.out}`);
    } else {
      process.stdout.write(txt.endsWith('\n') ? txt : txt + '\n');
    }
    return;
  }

  if (cmd === 'compare') {
    const yourUrl = pos[1];
    const compUrl = pos[2];
    if (!yourUrl || !compUrl) { console.error('Usage: geopulse compare <your-url> <competitor-url> [--json]'); process.exit(1); }
    const data = await apiJson(base, '/v1/compare', {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ your_url: yourUrl, competitor_url: compUrl }),
    });
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  usage();
  process.exit(1);
}

main().catch(err => {
  console.error(`Fatal: ${err && err.message ? err.message : String(err)}`);
  process.exit(1);
});
