const siteOrigin = "https://martech.blog";

export function siteUrl(value: string): string {
  const url = new URL(value, siteOrigin);
  if (!["http:", "https:"].includes(url.protocol) ||
      !["martech.blog", "www.martech.blog"].includes(url.hostname) ||
      url.port || url.username || url.password) {
    throw new Error(`Expected a MarTech Blog URL: ${value}`);
  }
  url.protocol = "https:";
  url.hostname = "martech.blog";
  return url.href;
}
