# geopulse-cli

Zero-dependency Node.js CLI for **AI Search & GEO Readiness Audits** via [GeoPulse](https://geopulse.creasework.com) (Creasework) — zero third-party LLM/AI API calls, processed on Creasework's dedicated server (OVHcloud Canada).

Check `robots.txt` access for `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, and `GPTBot`, validate & **auto-generate `/llms.txt`**, detect JS-only blank shells, inspect JSON-LD graphs, check WAF challenge risk, and run side-by-side competitor GEO comparisons.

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

| Plan | Monthly | Annual | Highlights |
| :--- | ---: | ---: | :--- |
| **Free** | €0 | €0 | Instant key (`POST /v1/keys/free`), 7-pillar audit & `/llms.txt` generator |
| **Starter** | **€29/mo** | €290/yr | Continuous GEO regression monitoring & webhook/Slack/Discord alerts |
| **Pro** *(Most Popular)* | **€79/mo** | €790/yr | More domains + **competitor compare API** (`POST /v1/compare`) + MCP |
| **Agency** | **€199/mo** | €1,990/yr | Multi-client monitoring & white-label printable GEO reports |

**1-Click Subscribe (mints API key automatically):** [Starter €29/mo](https://geopulse.creasework.com/buy/instant?pack=starter_monthly&ref=github) · [**Pro €79/mo**](https://geopulse.creasework.com/buy/instant?pack=pro_monthly&ref=github) · [Agency €199/mo](https://geopulse.creasework.com/buy/instant?pack=agency_monthly&ref=github) · [All plans & live demo](https://geopulse.creasework.com/pricing)

## Support & License

MIT © [Creasework](https://creasework.com) · [geopulse.creasework.com](https://geopulse.creasework.com) · `hello@creasework.com`
