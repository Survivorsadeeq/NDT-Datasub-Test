// Caches only the offline message. Account and wallet data are never stored.
const page = '<meta name="viewport" content="width=device-width"><body style="background:#0B1F3A;color:#fff;font-family:sans-serif;text-align:center;padding:30vh 20px"><h1>You are offline</h1><p>Reconnect to use your wallet.</p>';
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request).catch(() => new Response(page, { headers: { 'Content-Type': 'text/html' } })));
});
