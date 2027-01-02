import { getJson } from "./http.js";

/** @param {{ total_count: number, items: any[] }} body */
export function parsePullRequests(body) {
  const items = body.items
    .map((item) => ({
      repo: item.repository_url.split("/repos/")[1],
      number: item.number,
      mergedAt: item.pull_request.merged_at,
    }))
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));

  return { total: body.total_count, items };
}

/** Kullanıcının kendi depolarındaki PR'lar sayılmaz. */
export async function fetchMergedPullRequests({ user, limit, token }) {
  const query = `author:${user} is:pr is:merged is:public -user:${user}`;
  const params = new URLSearchParams({ q: query, per_page: "100", sort: "updated" });
  const headers = { accept: "application/vnd.github+json" };

  if (token) {
    headers.authorization = `Bearer ${token}`;
  }

  const { total, items } = parsePullRequests(await getJson(`https://api.github.com/search/issues?${params}`, headers));

  return { total, items: items.slice(0, limit) };
}
