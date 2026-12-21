export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname.startsWith('/mx/')) {
      const x = await fetch('https://contract.mexc.com' + u.pathname.slice(3) + u.search, {
        headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'application/json' }
      });
      const h = new Headers(x.headers);
      h.set('access-control-allow-origin', '*');
      return new Response(x.body, { status: x.status, headers: h });
    }
    return env.ASSETS.fetch(req);
  }
};
