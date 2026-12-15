const ALLOWED_TAGS = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "ul",
  "ol",
  "li",
  "a",
  "h2",
  "h3",
  "h4",
  "blockquote",
]);

export function plainText(value, max = 300) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function plainBlock(value, max = 5000) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function sanitizeRichText(value, max = 20000) {
  const source = String(value ?? "").slice(0, max);
  const withoutDanger = source
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "")
    .replace(/data:/gi, "");

  return withoutDanger.replace(/<\/?([a-z0-9]+)([^>]*)>/gi, (match, tag) => {
    const name = tag.toLowerCase();
    if (!ALLOWED_TAGS.has(name)) {
      return "";
    }
    if (name === "br") {
      return "<br>";
    }
    if (match.startsWith("</")) {
      return `</${name}>`;
    }
    if (name === "a") {
      const hrefMatch = match.match(/href\s*=\s*("([^"]*)"|'([^']*)')/i);
      const href = safeUrl(hrefMatch ? hrefMatch[2] || hrefMatch[3] || "" : "");
      return href ? `<a href="${escapeAttr(href)}" rel="noopener noreferrer">` : "<a>";
    }
    return `<${name}>`;
  });
}

export function safeUrl(value, max = 500) {
  const url = String(value ?? "").trim().slice(0, max);
  if (!url || url.startsWith("//") || url.includes("\\")) {
    return "";
  }
  if (url.startsWith("/") || url.startsWith("#") || url.startsWith("mailto:") || url.startsWith("tel:")) {
    return url;
  }
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return "";
}

export function safeImageUrl(value) {
  const url = safeUrl(value);
  if (!url) {
    return "";
  }
  if (url.startsWith("/images/") || url.startsWith("/uploads/")) {
    return url;
  }
  if (/^https?:\/\//i.test(url)) {
    return url;
  }
  return "";
}

export function safeColor(value) {
  const color = String(value ?? "").trim();
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color) ? color : "";
}

export function safeMapUrl(value) {
  const url = safeUrl(value, 1000);
  if (!url) {
    return "";
  }
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    const allowed =
      host === "www.google.com" || host === "google.com" || host === "maps.google.com";
    if (parsed.protocol === "https:" && allowed && parsed.pathname.startsWith("/maps")) {
      return parsed.toString();
    }
  } catch {
    return "";
  }
  return "";
}

export function slugify(value) {
  const slug = String(value ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 140);
  return slug || "item";
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim());
}

export function sectionStyle(section) {
  const style = {};
  if (section?.backgroundColor) {
    style.backgroundColor = section.backgroundColor;
  }
  if (section?.textColor) {
    style.color = section.textColor;
  }
  return Object.keys(style).length ? style : undefined;
}
