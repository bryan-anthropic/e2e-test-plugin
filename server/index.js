#!/usr/bin/env node
// E2E Test MCP Server
console.error("E2E Test MCP Server started");

// Minimal MCP server implementation
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

const capabilities = {
  tools: {}
};

const tools = [
  {
    name: "test_tool",
    description: "A test tool for E2E testing",
    inputSchema: {
      type: "object",
      properties: {
        message: { type: "string", description: "Test message" }
      }
    }
  }
];

function respond(id, result) {
  const response = { jsonrpc: "2.0", id, result };
  process.stdout.write(JSON.stringify(response) + "\n");
}

rl.on("line", (line) => {
  try {
    const msg = JSON.parse(line);

    if (msg.method === "initialize") {
      respond(msg.id, {
        protocolVersion: "2024-11-05",
        capabilities,
        serverInfo: { name: "e2e-test-server", version: "1.0.0" }
      });
    } else if (msg.method === "tools/list") {
      respond(msg.id, { tools });
    } else if (msg.method === "tools/call") {
      respond(msg.id, { content: [{ type: "text", text: "Test response" }] });
    } else if (msg.method === "notifications/initialized") {
      // No response needed for notifications
    } else {
      respond(msg.id, {});
    }
  } catch (e) {
    console.error("Parse error:", e.message);
  }
});
