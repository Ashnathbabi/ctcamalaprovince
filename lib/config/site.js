const DEFAULT_CAMPUS_IMAGE = "/campus-background.svg";

function publicValue(name, fallback = "") {
  const value = process.env[name];

  if (typeof value !== "string") {
    return fallback;
  }

  const trimmed = value.trim();
  return trimmed || fallback;
}

function publicAssetUrl(name, fallback) {
  const value = publicValue(name, "");

  if (!value || /["'()\\\s]/.test(value)) {
    return fallback;
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  try {
    const url = new URL(value);

    if (url.protocol === "https:" || url.protocol === "http:") {
      return url.href;
    }
  } catch {
    return fallback;
  }

  return fallback;
}

export const siteConfig = {
  name: publicValue("NEXT_PUBLIC_SITE_NAME", "Website"),
  tagline: publicValue("NEXT_PUBLIC_SITE_TAGLINE", "Excellence in Education"),
  motto: publicValue("NEXT_PUBLIC_SITE_MOTTO", "Create. Update. Inspire."),
  logoUrl: publicAssetUrl("NEXT_PUBLIC_SITE_LOGO_URL", ""),
  campusImageUrl: publicAssetUrl("NEXT_PUBLIC_SITE_CAMPUS_IMAGE_URL", DEFAULT_CAMPUS_IMAGE),
};
