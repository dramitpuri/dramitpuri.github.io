(function initWebMcp() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const hasToolManager = window.toolManager && typeof window.toolManager.registerTool === "function";
  const hasModelContext = document.modelContext && typeof document.modelContext.registerTool === "function";
  if (!hasToolManager && !hasModelContext) return;

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const cache = {};

  async function fetchJson(url) {
    if (cache[url]) return cache[url];
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
    const data = await res.json();
    cache[url] = data;
    return data;
  }

  const tools = [
    {
      name: "get_foundation_overview",
      title: "Get Dr. Amit Puri Foundation Overview",
      description: "Retrieve mission, Ingenuity Ladder theory of change, founder, and affiliated ecosystem.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      annotations: { readOnlyHint: true },
      execute: async () => fetchJson("/api/foundation.json"),
    },
    {
      name: "list_strategic_pillars",
      title: "List Six Strategic Pillars",
      description: "List the Six Strategic Pillars of the Dr. Amit Puri Foundation.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Optional keyword filter." } },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: async (input = {}) => {
        const data = await fetchJson("/api/pillars.json");
        const q = typeof input.query === "string" ? input.query.trim().toLowerCase() : "";
        const pillars = (data.pillars || []).filter((p) => !q || `${p.title} ${p.id}`.toLowerCase().includes(q));
        return { count: pillars.length, pillars };
      },
    },
    {
      name: "list_research_publications",
      title: "List Empirical Research Publications",
      description: "Retrieve empirical studies on Hybrid RAG, Cloud/LCNC TCO, and Microservices Code Smells.",
      inputSchema: {
        type: "object",
        properties: { query: { type: "string", description: "Optional keyword filter." } },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: async (input = {}) => {
        const data = await fetchJson("/api/research.json");
        const q = typeof input.query === "string" ? input.query.trim().toLowerCase() : "";
        const papers = (data.papers || []).filter((p) => !q || `${p.title} ${p.summary}`.toLowerCase().includes(q));
        return { author: data.author, count: papers.length, papers };
      },
    },
  ];

  const options = controller ? { signal: controller.signal } : undefined;
  const registrations = tools.map((tool) => {
    try {
      if (hasToolManager) {
        return Promise.resolve(
          window.toolManager.registerTool(
            {
              name: tool.name,
              naturalLanguageProperties: {
                title: tool.title,
                description: tool.description,
                inputSchema: tool.inputSchema,
                annotations: tool.annotations,
              },
              execute: tool.execute,
            },
            options
          )
        );
      }
      return Promise.resolve(
        document.modelContext.registerTool(
          {
            name: tool.name,
            title: tool.title,
            description: tool.description,
            inputSchema: tool.inputSchema,
            annotations: tool.annotations,
            execute: tool.execute,
          },
          options
        )
      );
    } catch (err) {
      return Promise.reject(err);
    }
  });

  Promise.allSettled(registrations);
  if (controller) window.addEventListener("pagehide", () => controller.abort(), { once: true });
})();
