const ALLOWED_SERVICES = new Set(["Branding", "Creative", "Website", "Marketing", "Lead Generation", "Advertising", "Other"]);

function clean(value, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return res.status(503).json({ error: "Enquiry service is not configured yet." });
  }
  const body = req.body && typeof req.body === "object" ? req.body : {};
  // Quiet bot trap. A real visitor leaves this field empty.
  if (clean(body.company_website, 300)) return res.status(200).json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 80);
  const website = clean(body.website, 300);
  const industry = clean(body.industry, 120);
  const budget = clean(body.budget, 120);
  const timeline = clean(body.timeline, 120);
  const description = clean(body.description, 5000);
  const services = Array.isArray(body.services) ? body.services.filter(x => ALLOWED_SERVICES.has(x)).slice(0, 7) : [];

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !description) {
    return res.status(400).json({ error: "Please provide your name, a valid email and project details." });
  }

  const rows = [
    ["Name", name], ["Company", company], ["Email", email], ["Phone", phone],
    ["Website", website], ["Industry", industry], ["Services", services.join(", ") || "Not specified"],
    ["Budget", budget], ["Timeline", timeline], ["Project details", description]
  ];
  const html = `<h2>New CLOFEAR STUDIO project enquiry</h2><table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;border-color:#ddd">${rows.map(([k,v]) => `<tr><th align="left">${escapeHtml(k)}</th><td>${escapeHtml(v || "—").replace(/\n/g,"<br>")}</td></tr>`).join("")}</table>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM_EMAIL,
        to: [ENQUIRY_TO_EMAIL],
        reply_to: email,
        subject: `New project enquiry — ${name}`,
        html
      })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("Resend delivery failed", response.status, result);
      return res.status(502).json({ error: "We couldn't send your enquiry right now. Please try again shortly." });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Enquiry delivery error", error);
    return res.status(500).json({ error: "Unable to send enquiry right now." });
  }
};
