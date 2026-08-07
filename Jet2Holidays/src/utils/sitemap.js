const DEFAULT_IGNORED_PREFIXES = [
  "/admin",
  "/auth",
  "/errors",
  "/js",
  "/orders",
  "/rating",
  "/sitemap",
  "/sitemap.xml",
  "/uploads"
];

const ensureLeadingSlash = (value) => {
  if (!value) return "/";
  return value.startsWith("/") ? value : `/${value}`;
};

const joinPaths = (base, segment) => {
  const safeBase = base === "/" ? "" : base;
  const safeSegment = segment === "/" ? "" : segment;
  const combined = `${safeBase}${ensureLeadingSlash(safeSegment)}`;
  const normalized = combined.replace(/\/{2,}/g, "/");
  return normalized.length ? normalized : "/";
};

const extractBasePathFromRegexp = (regexp) => {
  if (!regexp) return "";
  const match = regexp.toString().match(/\\\/([^\\\/\?]+)\\\?/);
  return match ? `/${match[1]}` : "";
};

const isStaticPath = (pathValue) => !pathValue.includes(":") && !pathValue.includes("*");

const collectRoutePaths = (stack, prefix, collector) => {
  stack.forEach((layer) => {
    if (layer.route?.path && layer.route?.methods?.get) {
      const paths = Array.isArray(layer.route.path)
        ? layer.route.path
        : [layer.route.path];

      paths.forEach((routePath) => {
        const fullPath = joinPaths(prefix, routePath);
        if (isStaticPath(fullPath)) {
          collector.add(fullPath);
        }
      });
      return;
    }

    if (layer.name === "router" && layer.handle?.stack) {
      const basePath = extractBasePathFromRegexp(layer.regexp);
      collectRoutePaths(layer.handle.stack, joinPaths(prefix, basePath), collector);
    }
  });
};

export const getSitemapPaths = (app, ignoredPrefixes = DEFAULT_IGNORED_PREFIXES) => {
  const collector = new Set();
  const stack = app.router?.stack || app._router?.stack || [];
  collectRoutePaths(stack, "", collector);

  return Array.from(collector).filter((pathValue) => {
    const normalized = ensureLeadingSlash(pathValue);
    return !ignoredPrefixes.some((prefix) => normalized.startsWith(prefix));
  });
};

const escapeXml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const buildSitemapXml = (entries) => {
  const urls = entries
    .map(({ loc, lastmod }) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(loc)}</loc>`];
      if (lastmod) {
        lines.push(`    <lastmod>${escapeXml(lastmod)}</lastmod>`);
      }
      lines.push(`  </url>`);
      return lines.join("\n");
    })
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    urls,
    `</urlset>`
  ].join("\n");
};
