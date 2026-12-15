import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/db/prisma";
import { LAYOUT_IDS, MAX_ITEMS, MAX_SECTIONS, PUBLIC_PATHS } from "./constants";
import { ensureCmsSeed } from "./seed";
import { SEEDED_PAGES } from "./page-seed";
import {
  plainBlock,
  plainText,
  safeColor,
  safeImageUrl,
  safeUrl,
  sanitizeRichText,
} from "./text";

const sectionInclude = {
  items: { orderBy: { sortOrder: "asc" } },
};

function serializeItem(item) {
  return {
    id: item.id,
    kind: item.kind,
    title: item.title,
    subtitle: item.subtitle,
    body: item.body,
    imageUrl: item.imageUrl,
    imageAlt: item.imageAlt,
    linkUrl: item.linkUrl,
    linkLabel: item.linkLabel,
    value: item.value,
    sortOrder: item.sortOrder,
    isEnabled: item.isEnabled,
  };
}

function serializeSection(section, enabledOnly) {
  const items = enabledOnly ? section.items.filter((item) => item.isEnabled) : section.items;
  return {
    id: section.id,
    layout: section.layout,
    title: section.title,
    subtitle: section.subtitle,
    body: section.body,
    backgroundColor: section.backgroundColor,
    textColor: section.textColor,
    imageUrl: section.imageUrl,
    imageAlt: section.imageAlt,
    linkUrl: section.linkUrl,
    linkLabel: section.linkLabel,
    align: section.align,
    sortOrder: section.sortOrder,
    isEnabled: section.isEnabled,
    items: items.map(serializeItem),
  };
}

function serializePage(page, enabledOnly) {
  const sections = enabledOnly
    ? page.sections.filter((section) => section.isEnabled)
    : page.sections;
  return {
    id: page.id,
    title: page.title,
    slug: page.slug,
    status: page.status,
    subtitle: page.subtitle,
    bannerImage: page.bannerImage,
    content: page.content,
    publishedAt: page.publishedAt ? page.publishedAt.toISOString() : null,
    updatedAt: page.updatedAt.toISOString(),
    sections: sections.map((section) => serializeSection(section, enabledOnly)),
  };
}

export function fallbackPage(slug) {
  const source = SEEDED_PAGES.find((page) => page.slug === slug);
  if (!source) {
    return null;
  }
  return {
    id: "",
    title: source.title,
    slug: source.slug,
    status: "published",
    subtitle: source.subtitle || "",
    bannerImage: source.bannerImage || "",
    content: "",
    publishedAt: null,
    updatedAt: null,
    sections: (source.sections || []).map((section, index) => ({
      id: `fallback-${slug}-${index}`,
      layout: section.layout,
      title: section.title || "",
      subtitle: section.subtitle || "",
      body: section.body || "",
      backgroundColor: "",
      textColor: "",
      imageUrl: section.imageUrl || "",
      imageAlt: section.imageAlt || "",
      linkUrl: section.linkUrl || "",
      linkLabel: section.linkLabel || "",
      align: section.align || "left",
      sortOrder: index,
      isEnabled: true,
      items: (section.items || []).map((item, itemIndex) => ({
        id: `fallback-${slug}-${index}-${itemIndex}`,
        kind: item.kind || "item",
        title: item.title || "",
        subtitle: item.subtitle || "",
        body: item.body || "",
        imageUrl: item.imageUrl || "",
        imageAlt: item.imageAlt || item.title || "",
        linkUrl: item.linkUrl || "",
        linkLabel: item.linkLabel || "",
        value: item.value || "",
        sortOrder: itemIndex,
        isEnabled: true,
      })),
    })),
  };
}

export async function getPage(slug, revision = "published") {
  try {
    await ensureCmsSeed();
    const prisma = await getPrisma();
    if (!prisma) {
      return fallbackPage(slug);
    }
    const page = await prisma.page.findUnique({
      where: { slug },
      include: {
        sections: {
          where: { revision },
          orderBy: { sortOrder: "asc" },
          include: sectionInclude,
        },
      },
    });
    if (!page) {
      return fallbackPage(slug);
    }
    return serializePage(page, revision === "published");
  } catch (error) {
    console.error(`Unable to load page ${slug}`);
    return fallbackPage(slug);
  }
}

function cleanItem(item, index, kind) {
  return {
    kind: plainText(item?.kind || kind || "item", 30) || "item",
    title: plainText(item?.title, 300),
    subtitle: plainText(item?.subtitle, 500),
    body: sanitizeRichText(item?.body),
    imageUrl: safeImageUrl(item?.imageUrl),
    imageAlt: plainText(item?.imageAlt || item?.title, 300),
    linkUrl: safeUrl(item?.linkUrl),
    linkLabel: plainText(item?.linkLabel, 200),
    value: plainText(item?.value, 120),
    sortOrder: index,
    isEnabled: item?.isEnabled !== false,
  };
}

function cleanSection(section, index) {
  const layout = LAYOUT_IDS.has(section?.layout) ? section.layout : "text";
  const align = section?.align === "right" ? "right" : "left";
  const items = Array.isArray(section?.items) ? section.items.slice(0, MAX_ITEMS) : [];
  return {
    layout,
    title: plainText(section?.title, 300),
    subtitle: plainText(section?.subtitle, 500),
    body: layout === "custom" || layout === "text" || layout === "heading" || layout === "image-text" || layout.startsWith("image-text")
      ? sanitizeRichText(section?.body)
      : sanitizeRichText(section?.body),
    backgroundColor: safeColor(section?.backgroundColor),
    textColor: safeColor(section?.textColor),
    imageUrl: safeImageUrl(section?.imageUrl),
    imageAlt: plainText(section?.imageAlt, 300),
    linkUrl: safeUrl(section?.linkUrl),
    linkLabel: plainText(section?.linkLabel, 200),
    align,
    sortOrder: index,
    isEnabled: section?.isEnabled !== false,
    items: {
      create: items.map((item, itemIndex) => cleanItem(item, itemIndex, "item")),
    },
  };
}

export function revalidatePublic(slug) {
  const path = PUBLIC_PATHS[slug];
  if (path) {
    revalidatePath(path);
  }
  if (slug === "gallery") {
    revalidatePath("/gallery", "layout");
  }
  revalidatePath("/", "layout");
}

export async function savePageDraft(slug, payload) {
  await ensureCmsSeed();
  const prisma = await getPrisma();
  if (!prisma) {
    return { ok: false, message: "Database is not configured." };
  }
  const page = await prisma.page.findUnique({ where: { slug } });
  if (!page) {
    return { ok: false, message: "This page is not available." };
  }

  const sections = Array.isArray(payload?.sections) ? payload.sections.slice(0, MAX_SECTIONS) : [];
  const title = plainText(payload?.title, 200) || page.title;
  const subtitle = plainText(payload?.subtitle, 500);
  const bannerImage = safeImageUrl(payload?.bannerImage);

  await prisma.$transaction(async (tx) => {
    await tx.pageSection.deleteMany({ where: { pageId: page.id, revision: "draft" } });
    for (const [index, section] of sections.entries()) {
      await tx.pageSection.create({
        data: {
          pageId: page.id,
          revision: "draft",
          ...cleanSection(section, index),
        },
      });
    }
    await tx.page.update({
      where: { id: page.id },
      data: {
        title,
        subtitle,
        bannerImage,
        status: "draft",
      },
    });
  });

  return { ok: true, message: "Draft saved." };
}

export async function publishPage(slug) {
  await ensureCmsSeed();
  const prisma = await getPrisma();
  if (!prisma) {
    return { ok: false, message: "Database is not configured." };
  }
  const page = await prisma.page.findUnique({
    where: { slug },
    include: {
      sections: {
        where: { revision: "draft" },
        orderBy: { sortOrder: "asc" },
        include: sectionInclude,
      },
    },
  });
  if (!page) {
    return { ok: false, message: "This page is not available." };
  }

  await prisma.$transaction(async (tx) => {
    await tx.pageSection.deleteMany({ where: { pageId: page.id, revision: "published" } });
    for (const section of page.sections) {
      await tx.pageSection.create({
        data: {
          pageId: page.id,
          revision: "published",
          layout: section.layout,
          title: section.title,
          subtitle: section.subtitle,
          body: section.body,
          backgroundColor: section.backgroundColor,
          textColor: section.textColor,
          imageUrl: section.imageUrl,
          imageAlt: section.imageAlt,
          linkUrl: section.linkUrl,
          linkLabel: section.linkLabel,
          align: section.align,
          sortOrder: section.sortOrder,
          isEnabled: section.isEnabled,
          items: {
            create: section.items.map((item) => ({
              kind: item.kind,
              title: item.title,
              subtitle: item.subtitle,
              body: item.body,
              imageUrl: item.imageUrl,
              imageAlt: item.imageAlt,
              linkUrl: item.linkUrl,
              linkLabel: item.linkLabel,
              value: item.value,
              sortOrder: item.sortOrder,
              isEnabled: item.isEnabled,
            })),
          },
        },
      });
    }
    await tx.page.update({
      where: { id: page.id },
      data: { status: "published", publishedAt: new Date() },
    });
  });

  revalidatePublic(slug);
  return { ok: true, message: "Page published." };
}

export function plainContent(value, max) {
  return plainBlock(value, max);
}
