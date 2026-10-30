export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://example.com";

export function absoluteUrl(path: string = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
