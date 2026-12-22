type Server = "apache" | "nginx";
type Mapping = { source: string; destination: string };

function isSimplePath(value: string): boolean {
  return /^\/[a-zA-Z0-9._~/-]*$/.test(value) &&
    !value.includes("//") &&
    !value.split("/").some((part) => part === "." || part === "..");
}

function isDestination(value: string): boolean {
  if (isSimplePath(value)) return true;
  const match = /^https?:\/\/[a-zA-Z0-9.:-]+(\/[a-zA-Z0-9._~/-]*)?$/.exec(value);
  if (!match || !isSimplePath(match[1] || "/")) return false;
  try {
    const url = new URL(value);
    return !!url.hostname && isSimplePath(url.pathname);
  } catch {
    return false;
  }
}

export function generateRedirects(input: string, server: Server): { config: string; warnings: string[] } {
  if (server !== "apache" && server !== "nginx") throw new Error("Choose Apache or Nginx.");
  const mappings: Mapping[] = [];
  for (const [index, raw] of input.split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line) continue;
    const parts = line.split(/\s*(?:->|=>|,)\s*/);
    if (parts.length !== 2 || !isSimplePath(parts[0]) || !isDestination(parts[1])) {
      throw new Error(`Line ${index + 1} is invalid. Use a simple source path and a supported destination, separated by ->, =>, or a comma.`);
    }
    mappings.push({ source: parts[0], destination: parts[1] });
  }
  if (!mappings.length) throw new Error("Enter at least one mapping, for example /old -> /new.");

  const seen = new Set<string>();
  const warnings: string[] = [];
  const config = mappings.map(({ source, destination }) => {
    if (source === destination) warnings.push(`Source and destination are identical: ${source}`);
    if (seen.has(source)) warnings.push(`Duplicate source mapped more than once: ${source}`);
    seen.add(source);
    const pattern = source.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return server === "nginx"
      ? `rewrite ^${pattern}$ ${destination} permanent;`
      : `RedirectMatch 301 "^${pattern}$" "${destination}"`;
  }).join("\n");
  return { config, warnings };
}
