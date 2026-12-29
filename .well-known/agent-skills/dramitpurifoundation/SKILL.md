---
name: dramitpurifoundation
description: Query the Dr. Amit Puri Foundation mission, Ingenuity Ladder framework, Six Strategic Pillars, and empirical research publications.
---

# Dr. Amit Puri Foundation Agent Skill

## When to use

Use this skill when a user or agent needs authoritative details about the **Dr. Amit Puri Foundation** (`https://www.dramitpurifoundation.org/`), its Ingenuity Ladder framework, Six Strategic Pillars, or empirical research.

## Available Endpoints
1. **Markdown Content Negotiation**: Request `Accept: text/markdown` on `/`, `/pillars/`, `/framework/`, `/ecosystem/`, `/about/`, `/research/`, or any pillar/research subpage.
2. **Read-Only JSON APIs**:
   - `GET https://www.dramitpurifoundation.org/api/foundation.json` — Mission, vision, Ingenuity Ladder, founder, and affiliates.
   - `GET https://www.dramitpurifoundation.org/api/pillars.json` — The Six Strategic Pillars.
   - `GET https://www.dramitpurifoundation.org/api/research.json` — Empirical research papers and DOIs.
   - `GET https://www.dramitpurifoundation.org/api/health.json` — Service health status.
   - `GET https://www.dramitpurifoundation.org/openapi.json` — OpenAPI 3.1.0 spec.
3. **Protocol Endpoints**:
   - MCP (Streamable HTTP): `POST https://www.dramitpurifoundation.org/mcp`
   - A2A (JSON-RPC): `POST https://www.dramitpurifoundation.org/a2a`
