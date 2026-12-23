# geopulse-cli

Zero-dependency Node.js CLI for **AI Search & GEO Readiness Audits** via [GeoPulse](https://geopulse.creasework.com) (Creasework) — zero third-party LLM/AI API calls, processed on Creasework's dedicated server (OVHcloud Canada).

Check `robots.txt` access for `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, and `GPTBot`, validate & **auto-generate `/llms.txt`**, detect JS-only blank shells, inspect JSON-LD graphs, check WAF challenge risk, and run side-by-side competitor GEO comparisons.


## Live Top-50 SaaS AI-Search Benchmark (2026)

Explore our live **Dec 20, 2026** scan of 50 major SaaS, DevTools & AI sites at **[geopulse.creasework.com/benchmark](https://geopulse.creasework.com/benchmark)**:
- **Automation & No-Code** led (#1, avg `91/100`, `0/10` blocking bots) — **`zapier.com` (`A+ 98`)**, **`make.com` (`A+ 96`)**, **`hubspot.com` (`A+ 96`)**
- **AI & Productivity** ranked last (avg `75/100`, `5/10` missing `/llms.txt`, `3/10` blocking bots) — **`openai.com` (`D 59`)**, **`anthropic.com` (`C 66`)**, **`figma.com` (`D 62`, blocks 4 bots)**

### Embeddable Live AI-Search Badge

[![AI-Search Ready](https://geopulse.creasework.com/badge/stripe.com.svg)](https://geopulse.creasework.com/score/stripe.com)

```markdown
[![AI-Search Ready](https://geopulse.creasework.com/badge/stripe.com.svg)](https://geopulse.creasework.com/score/stripe.com)
```

## Quick Start

```bash
# 1. Mint a free API key
node geopulse.js free-key
export GEOPULSE_API_KEY="YOUR_KEY"

# 2. Run a 7-pillar AI search / GEO audit
node geopulse.js audit https://example.com

# 3. Auto-generate a ready-to-paste /llms.txt
node geopulse.js llms-txt https://example.com --out llms.txt

# 4. Compare your site vs a competitor (Pro / Agency)
node geopulse.js compare https://yoursite.com https://competitor.com --json
```

*(Or link globally with `npm link` to run `geopulse ...` directly.)*

## Remote MCP Server & GitHub Action

- **MCP Server:** `https://geopulse.creasework.com/mcp` ([setup guide](https://geopulse.creasework.com/mcp-server))
- **GitHub Action:** [`creasework/geopulse-action`](https://github.com/creasework/geopulse-action) (`uses: creasework/geopulse-action@v1`)

## Pricing (EUR — 2 Months Free on Annual)

| Plan | Monthly *(FOUNDING20 × 3 mo)* | Annual | Highlights |
| :--- | ---: | ---: | :--- |
| **Free** | €0 | €0 | **15 audits/mo**, instant key (`POST /v1/keys/free`), 7-pillar audit & `/llms.txt` generator |
| **Solo** | **€7.20/mo** *(reg. €9)* | €90/yr | **2 domains daily**, **150 audits/mo** |
| **Starter** | **€23.20/mo** *(reg. €29)* | €290/yr | Continuous GEO regression monitoring & webhook/Slack/Discord alerts |
| **Pro** *(Most Popular)* | **€63.20/mo** *(reg. €79)* | €790/yr | More domains + **competitor compare API** (`POST /v1/compare`) + MCP |
| **Agency** | **€159.20/mo** *(reg. €199)* | €1,990/yr | Multi-client monitoring & white-label printable GEO reports |

**Plans (20% off first 3 mo auto-applied via `FOUNDING20`):** [Solo €7.20/mo](https://geopulse.creasework.com/pricing?ref=github) · [Starter €23.20/mo](https://geopulse.creasework.com/pricing?ref=github) · [**Pro €63.20/mo**](https://geopulse.creasework.com/pricing?ref=github) · [Agency €159.20/mo](https://geopulse.creasework.com/pricing?ref=github) · [All plans & live demo](https://geopulse.creasework.com/pricing)

## Support & License

MIT © [Creasework](https://creasework.com) · [geopulse.creasework.com](https://geopulse.creasework.com) · `hello@creasework.com`
