# AGENTS.md: dramitpurifoundation.org

Public, read-only access to the Dr. Amit Puri Foundation strategic framework, Six Strategic Pillars, Ingenuity Ladder, and empirical research publications (`https://www.dramitpurifoundation.org/`). No account or API key is needed.

## Installation

For an MCP client that supports remote Streamable HTTP servers, add:

```json
{
  "mcpServers": {
    "dramitpurifoundation": {
      "url": "https://www.dramitpurifoundation.org/mcp"
    }
  }
}
```

## Configuration

- MCP endpoint: `https://www.dramitpurifoundation.org/mcp`
- MCP server card: `https://www.dramitpurifoundation.org/mcp/server-card`
- A2A endpoint: `https://www.dramitpurifoundation.org/a2a`
- A2A agent card: `https://www.dramitpurifoundation.org/.well-known/agent-card.json`
- OpenAPI description: `https://www.dramitpurifoundation.org/openapi.json`
- Authentication: none

## Usage

Read a page as Markdown:

```sh
curl -H "Accept: text/markdown" https://www.dramitpurifoundation.org/framework/
```

List the MCP tools:

```sh
curl -X POST https://www.dramitpurifoundation.org/mcp \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Tools: `get_foundation_overview`, `list_strategic_pillars`, `list_research_publications`, `get_contact_info`.
