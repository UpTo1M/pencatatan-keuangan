export default async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ error: "method_not_allowed" }); return; }
  try {
    const r = await fetch("https://ofcghudkvoxjgqgobaui.supabase.co/functions/v1/admin-stats", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: req.headers.apikey || "",
        Authorization: req.headers.authorization || "",
      },
      body: JSON.stringify(req.body || {}),
    });
    const t = await r.text();
    res.status(r.status).setHeader("Content-Type", "application/json").send(t);
  } catch (e) {
    res.status(502).json({ error: "proxy_failed", detail: String(e && e.message || e) });
  }
}
