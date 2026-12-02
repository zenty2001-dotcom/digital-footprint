// Cloudflare Pages Function: returns connection metadata for this request only.
// Nothing is written to storage, logs, cookies, or a database by this function.
export async function onRequest({ request }) {
  const cf = request.cf || {};
  const data = {
    ip: request.headers.get("CF-Connecting-IP") || null,
    country: cf.country || null,
    region: cf.region || null,
    city: cf.city || null,
    postalCode: cf.postalCode || null,
    timezone: cf.timezone || null,
    asOrganization: cf.asOrganization || null,
    colo: cf.colo || null
  };

  return new Response(JSON.stringify(data), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, private",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
