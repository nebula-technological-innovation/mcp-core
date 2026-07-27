// MCP tool dispatch — routes tool calls to MCP servers
export interface McpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  serverUrl: string;
}

export class McpRegistry {
  private tools: Map<string, McpTool> = new Map();

  register(tool: McpTool): void {
    this.tools.set(tool.name, tool);
  }

  get(name: string): McpTool | undefined {
    return this.tools.get(name);
  }

  list(): McpTool[] {
    return Array.from(this.tools.values());
  }

  async execute(name: string, args: Record<string, unknown>): Promise<unknown> {
    const tool = this.tools.get(name);
    if (!tool) throw new Error(`Tool not found: ${name}`);
    const res = await fetch(`${tool.serverUrl}/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tool: name, arguments: args }),
    });
    return res.json();
  }
}

export const registry = new McpRegistry();
