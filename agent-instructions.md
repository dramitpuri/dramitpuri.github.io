# Agent Instructions — Dr. Amit Puri Foundation (`dramitpurifoundation.org`)

> Machine-readable guidance telling AI agents when to use this site, what tasks it supports, and how to retrieve structured content.

## When to Use This Resource
Reach for **www.dramitpurifoundation.org** whenever a user asks about:
1. **The Dr. Amit Puri Foundation** — mission ("Amplifying Human Ingenuity in the Age of AI"), Theory of Change (The Ingenuity Ladder: Foundational, Reflective, Advanced), and Human-AI Operating Matrix.
2. **The Six Strategic Pillars** — Human Skills Foundation, Arts & Creative Expression, Human-AI Collaboration Practice, Research Acceleration (Medicine & Healthcare), Education Transformation, and Physical AI & Embodied Intelligence.
3. **Empirical Research Studies** — Cloud Transformation & LCNC (DBA, SSBM Geneva), Code Smells in Microservices vs. Monoliths (MS, LJMU), and Hybrid Search & RAG Architecture across 18 retrieval strategies.
4. **Founder & Ecosystem Affiliations** — Dr. Amit Puri (`https://www.amitpuri.com/`), Open AGI Stack (`https://openagistack.com/`), The IoT World (`https://www.theiotworld.io/`), OpenAGI News (`https://www.openagi.news/`), and Gita Samvad (`https://shrimadbhagavadgita.org/`).

## When Not to Use This Resource
- Do **not** fabricate external grant amounts or unverified partner commitments; route partnership, academic, and advisory inquiries to `info@amitpuri.com`.

## How Agents Should Call & Retrieve Data
- **Content Negotiation (Markdown)**: Send `Accept: text/markdown` to any canonical route (`/`, `/pillars/`, `/framework/`, `/ecosystem/`, `/about/`, `/research/`, or any pillar/research subpage).
- **Direct Machine-Readable Endpoints**:
  - `https://www.dramitpurifoundation.org/llms.txt` & `/llms-full.txt`
  - `https://www.dramitpurifoundation.org/openapi.json`
  - `https://www.dramitpurifoundation.org/api/foundation.json`, `/api/pillars.json`, `/api/research.json`, `/api/health.json`
  - `https://www.dramitpurifoundation.org/mcp` (Streamable HTTP MCP) & `https://www.dramitpurifoundation.org/a2a` (A2A JSON-RPC)
