# geopulse-cli

Zero-dependency Node.js CLI for **AI Search & GEO Readiness Audits** via [GeoPulse](https://geopulse.creasework.com) (Creasework) — zero third-party LLM/AI API calls, processed on Creasework's dedicated server (**OVHcloud Canada**).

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
# 1. Mint a free API key (15 audits/mo, no signup)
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

## Remote MCP Server (7 Tools, OAuth 2.1), GitHub Action & Free SVG Badges

- **Remote MCP (7 tools, OAuth 2.1 + PKCE S256):** `https://geopulse.creasework.com/mcp` ([setup guide](https://geopulse.creasework.com/mcp-server))
- **GitHub Action:** [`creasework/geopulse-action`](https://github.com/creasework/geopulse-action) (`uses: creasework/geopulse-action@v1`)
- **Free Live README SVG Badges (zero login):** `https://creasework.com/badges/`

## Pricing (EUR — `FOUNDING20` -20% × 3 mo Auto-Applied · Annual = 2 Months Free)

| Plan | Founding (`× 3 mo`) | Regular Monthly | Annual | Highlights |
| :--- | ---: | ---: | ---: | :--- |
| **Free** | €0 | €0 | €0 | **15 audits/mo** + 1 monitored domain (`POST /v1/keys/free`) |
| **Solo** | **€7.20/mo** | €9/mo | €90/yr | **150 audits/mo** + 2 daily domains |
| **Starter** | **€23.20/mo** | €29/mo | €290/yr | **500 audits/mo** + 5 domains, webhook/Slack/Discord alerts |
| **Pro** | **€63.20/mo** | €79/mo | €790/yr | **2,500 audits/mo** + 25 domains + **competitor compare API** |
| **Agency** | **€159.20/mo** | €199/mo | €1,990/yr | **10,000 audits/mo** + 100 domains + white-label printable GEO reports |
| **Creasework Builder Pass** *(Recommended)* | **€23.20/mo** | €29/mo | €290/yr | **All 7 Creasework APIs & 83 MCP tools** (**7/7 instant keys**) |

- **GeoPulse Plans & Live Demo:** https://geopulse.creasework.com/pricing?ref=github
- **Builder Pass (€23.20/mo, 7/7 instant) & All-Access Agency Pass (€159.20/mo):** https://creasework.com/pricing/

## Support & License

MIT © [Creasework](https://creasework.com) · [geopulse.creasework.com](https://geopulse.creasework.com) · `hello@creasework.com`
