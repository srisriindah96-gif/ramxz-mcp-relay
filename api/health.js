export default function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  return res.status(200).json({
    ok: true,
    service: "RAMXZ MCP Relay",
    status: "online",
    rustudio: "not_connected",
    message: "Health check berhasil."
  });
}
