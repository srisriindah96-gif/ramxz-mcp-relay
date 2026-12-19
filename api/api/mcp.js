
export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method === "GET") {
    return res.status(200).json({
      name: "RAMXZ MCP Relay",
      status: "online",
      rustudio: "not_connected"
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const body = req.body || {};
  const { id, method, params } = body;

  if (!method) {
    return res.status(400).json({ error: "Missing method" });
  }

  if (method.startsWith("notifications/")) {
    return res.status(202).end();
  }

  let result;

  if (method === "initialize") {
    result = {
      protocolVersion: "2025-03-26",
      capabilities: { tools: {} },
      serverInfo: {
        name: "ramxz-mcp-relay",
        version: "1.0.0"
      }
    };
  } else if (method === "ping") {
    result = {};
  } else if (method === "tools/list") {
    result = {
      tools: [{
        name: "relay_status",
        description: "Check RAMXZ relay and Rustudio connection status.",
        inputSchema: {
          type: "object",
          properties: {},
          additionalProperties: false
        }
      }]
    };
  } else if (method === "tools/call") {
    if (params?.name !== "relay_status") {
      return res.status(200).json({
        jsonrpc: "2.0",
        id,
        error: {
          code: -32602,
          message: "Unknown tool"
        }
      });
    }

    result = {
      content: [{
        type: "text",
        text: JSON.stringify({
          relay: "online",
          rustudio: "not_connected",
          message: "Relay aktif, tetapi bridge Rustudio belum tersedia."
        })
      }]
    };
  } else {
    return res.status(200).json({
      jsonrpc: "2.0",
      id,
      error: {
        code: -32601,
        message: "Method not found"
      }
    });
  }

  if (id === undefined || id === null) {
    return res.status(202).end();
  }

  return res.status(200).json({
    jsonrpc: "2.0",
    id,
    result
  });
}
