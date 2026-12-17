// Gives WhatsApp a personal preview, then opens the card.
module.exports = (req, res) => {
  const raw = String(req.query.c || '');
  const c = /^w-[a-z]+-[a-z]+-[0-9a-f]*-[0-9a-f]*-[0-9a-f]*$/.test(raw) ? raw : '';
  const esc = s => s.replace(/[&<>"']/g, x => '&#' + x.charCodeAt(0) + ';');
  const name = c ? Buffer.from(c.split('-')[3], 'hex').toString('utf8').slice(0, 30) : '';
  const title = esc((name ? name + ', you' : 'You') + '’ve got a New Year surprise 💌');
  const desc = 'Tap to open your Happy New Year 2027 card ✨';
  const site = 'https://' + esc(String(req.headers.host));
  const to = c ? '/#' + c : '/';
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`<!DOCTYPE html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${site}/preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
</head><body><a href="${to}">Open your card</a>
<script>location.replace(${JSON.stringify(to)})</script></body></html>`);
};
