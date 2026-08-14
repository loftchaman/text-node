require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const PORT = Number(process.env.PORT || 3000);
const CLIENT_ID = process.env.UPWORK_CLIENT_ID || "";
const CLIENT_SECRET = process.env.UPWORK_CLIENT_SECRET || "";
const CALLBACK_URL =
  process.env.UPWORK_CALLBACK_URL ||
  `http://localhost:${PORT}/api/upwork/callback`;

app.get("/", (req, res) => {
  res.type("html").send(`
    <!doctype html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <title>LOFT Upwork Integration</title>
        <style>
          body{font-family:Arial,sans-serif;max-width:760px;margin:60px auto;padding:0 20px;color:#222}
          .card{border:1px solid #ddd;border-radius:12px;padding:28px}
          code{background:#f5f5f5;padding:3px 6px;border-radius:5px}
          .ok{color:#16803c}.warn{color:#9a6700}
          a.button{display:inline-block;padding:12px 18px;background:#111;color:#fff;text-decoration:none;border-radius:8px;margin-top:15px}
        </style>
      </head>
      <body>
        <div class="card">
          <h1>LOFT Upwork Integration</h1>
          <p class="ok">Application is running.</p>
          <p><strong>OAuth callback:</strong><br><code>${CALLBACK_URL}</code></p>
          ${CLIENT_ID
            ? '<a class="button" href="/auth/upwork">Connect Upwork</a>'
            : '<p class="warn">Add UPWORK_CLIENT_ID to the environment variables before connecting Upwork.</p>'}
        </div>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.json({ ok: true, service: "loft-upwork-oauth", time: new Date().toISOString() });
});

app.get("/auth/upwork", (req, res) => {
  if (!CLIENT_ID) {
    return res.status(500).send("UPWORK_CLIENT_ID is not configured.");
  }

  const params = new URLSearchParams({
    response_type: "code",
    client_id: CLIENT_ID,
    redirect_uri: CALLBACK_URL
  });

  res.redirect(
    `https://www.upwork.com/ab/account-security/oauth2/authorize?${params.toString()}`
  );
});

app.get("/api/upwork/callback", async (req, res) => {
  const { code, error, error_description } = req.query;

  if (error) {
    return res.status(400).send(`
      <h2>Upwork authorization was not completed</h2>
      <p>${escapeHtml(error)}</p>
      <p>${escapeHtml(error_description || "")}</p>
    `);
  }

  if (!code) {
    return res.status(400).send("No authorization code was returned by Upwork.");
  }

  // V1 intentionally stops after receiving the authorization code.
  // After the API application is approved and credentials are configured,
  // exchange this code server-side for access/refresh tokens.
  console.log("Received Upwork authorization code.");
  res.type("html").send(`
    <h2>Upwork callback is working</h2>
    <p>Authorization code received successfully.</p>
    <p>The OAuth callback endpoint is ready. Token exchange will be enabled
    after the approved Upwork credentials are configured.</p>
  `);
});

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[ch]));
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`LOFT Upwork OAuth app listening on port ${PORT}`);
  console.log(`Callback URL: ${CALLBACK_URL}`);
});