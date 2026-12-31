// Sends a message to phones from this computer, with the Firebase tool's own sign-in: node build/push.js look all | node build/push.js news t-all '{"h":"…"}'
// The live sender is build/push.gs. This one is for tests (channels starting with t-) and for changes this computer publishes itself.
const L = '/usr/local/lib/node_modules/firebase-tools/lib/', P = 'thirtyatrpr', [, , what, to, more] = process.argv;
if (!/^(look|news)$/.test(what || '') || !/^[A-Za-z0-9_-]{1,40}$/.test(to || '')) { console.log('look|news channel [json]'); process.exit(1); }
(async () => {
  const { requireAuth } = require(L + 'requireAuth'), au = require(L + 'auth'), u = au.getGlobalDefaultAccount(); await requireAuth({ project: P, user: u.user, tokens: u.tokens });
  const t = await require(L + 'apiv2').getAccessToken();
  const r = await fetch(`https://fcm.googleapis.com/v1/projects/${P}/messages:send`, { method: 'POST', headers: { Authorization: 'Bearer ' + t, 'x-goog-user-project': P, 'Content-Type': 'application/json' }, body: JSON.stringify({ message: { topic: to, data: { do: what, ...JSON.parse(more || '{}') }, android: { priority: 'HIGH', ttl: '86400s' } } }) });
  console.log(r.status, (await r.text()).slice(0, 400)); process.exit(r.ok ? 0 : 1);
})().catch((e) => { console.log('FAILED', e.message); process.exit(1); });
