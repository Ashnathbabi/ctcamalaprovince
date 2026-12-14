export function safeAdminPath(value) {
  if (typeof value !== "string" || value.length === 0) {
    return "/admin";
  }

  let path = value;

  if (!value.startsWith("/")) {
    try {
      const url = new URL(value);

      if (url.protocol !== "http:" && url.protocol !== "https:") {
        return "/admin";
      }

      path = url.pathname;
    } catch {
      return "/admin";
    }
  }

  if (
    !path.startsWith("/admin") ||
    path.startsWith("//") ||
    path.startsWith("/admin/login") ||
    path.includes("\\")
  ) {
    return "/admin";
  }

  return path.split("?")[0];
}

export function adminPathFromLocation(value) {
  if (typeof value !== "string" || value.length === 0) {
    return null;
  }

  try {
    const url = new URL(value, "http://localhost");

    if (url.searchParams.has("error")) {
      return null;
    }

    if (!url.pathname.startsWith("/admin") || url.pathname.startsWith("/admin/login")) {
      return null;
    }

    return url.pathname;
  } catch {
    return null;
  }
}
