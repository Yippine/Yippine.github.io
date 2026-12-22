---
title: "Concept card: MCP (Model Context Protocol)"
---
# Concept card: MCP (Model Context Protocol)

## Card
| Field | Content (one or two sentences) | Source |
|---|---|---|
| Born | 2024-11-25: Anthropic released MCP; at the time each application wrote its own dedicated data integrations | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Predecessor | Each application wrote a dedicated integration for each data source; MCP unified this into an open protocol | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Inventor / definer | Anthropic (created by David Soria Parra and Justin Spahr-Summers) | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Peak | Rising (as of 2026): on 2025-12-09 Anthropic donated MCP to the Agentic AI Foundation under the Linux Foundation; the announcement said there were over 10,000 public MCP servers and over 97 million monthly downloads of the Python and TypeScript SDKs | Anthropic 2025-12-09 https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation |
| Function | Connect AI applications to external tools and data sources through a standard protocol; the release included a specification, SDKs, and prebuilt servers | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Purpose | Write a server once per data source and every AI application can connect | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Scenario | Claude Desktop connecting to local Google Drive, Slack, GitHub, Postgres, and other servers | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Upper limit | Tool definitions are preloaded into the context; with many tools they eat many tokens, adding response time and cost | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| Lower limit | Medium barrier: write a server following the SDK, and the client only configures the connection; most everyday AI applications have it built in | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Boundary | Fits: a limited number of tools with lean definitions; doesn't fit: loading hundreds or thousands of tools at once | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| Strength | Matches the function and lower limit: write once, connect everywhere | Anthropic, Introducing the Model Context Protocol (2024-11-25) https://www.anthropic.com/news/model-context-protocol |
| Weakness | Matches the upper limit: the more tools, the fatter the context | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| Retired | Still in use (2026); no sign of retirement, but Anthropic has introduced tool search to avoid preloading definitions | Anthropic Docs, Manage tool context https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context |
| Open problem | How to avoid filling the context when there are very many tools? | Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| Next evolution / breakthrough | Tool search and programmatic tool calling: load definitions on demand; an Anthropic engineering post demonstrated cutting usage from 150,000 tokens to 2,000 with code execution | Anthropic Docs, Manage tool context https://platform.claude.com/docs/en/agents-and-tools/tool-use/manage-tool-context; Anthropic, Code execution with MCP https://www.anthropic.com/engineering/code-execution-with-mcp |
| Prerequisites | Function calling and structured JSON output (see the [tool call card](/en/cards/card-ai-tool-calls/)) | Author's notes |
| Full content | FOS's 2025-09 "gear context" experiment loaded rules in segments with an MCP server; testing showed it was worse and it was shelved | Author's notes |
