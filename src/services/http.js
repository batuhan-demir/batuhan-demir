/**
 * @param {string} url
 * @param {Record<string, string>} [headers]
 */
export async function getJson(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });

  if (!res.ok) {
    throw new Error(`${new URL(url).host} responded with ${res.status}`);
  }

  return res.json();
}
