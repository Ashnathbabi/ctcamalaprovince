import { getPrisma } from "@/lib/db/prisma";
import { communities } from "./initial-communities";
import { institutionSections } from "./initial-institutions";
import {
  INSTITUTION_EXTRAS,
  SEEDED_CONTACT,
  SEEDED_FOOTER,
  SEEDED_GALLERY,
  SEEDED_PAGES,
} from "./page-seed";
import { slugify } from "./text";

let seedPromise = null;

function sectionCreate(pageId, revision, section, sortOrder) {
  return {
    pageId,
    revision,
    layout: section.layout,
    title: section.title || "",
    subtitle: section.subtitle || "",
    body: section.body || "",
    backgroundColor: section.backgroundColor || "",
    textColor: section.textColor || "",
    imageUrl: section.imageUrl || "",
    imageAlt: section.imageAlt || "",
    linkUrl: section.linkUrl || "",
    linkLabel: section.linkLabel || "",
    align: section.align || "left",
    sortOrder,
    isEnabled: true,
    items: {
      create: (section.items || []).map((item, index) => ({
        kind: item.kind || "item",
        title: item.title || "",
        subtitle: item.subtitle || "",
        body: item.body || "",
        imageUrl: item.imageUrl || "",
        imageAlt: item.imageAlt || item.title || "",
        linkUrl: item.linkUrl || "",
        linkLabel: item.linkLabel || "",
        value: item.value || "",
        sortOrder: index,
        isEnabled: true,
      })),
    },
  };
}

export async function ensureCmsSeed() {
  if (!seedPromise) {
    seedPromise = runSeed().catch((error) => {
      seedPromise = null;
      throw error;
    });
  }
  return seedPromise;
}

async function runSeed() {
  const prisma = await getPrisma();
  if (!prisma) {
    return;
  }

  const existing = await prisma.page.findUnique({ where: { slug: "home" } });
  if (existing) {
    return;
  }

  const usedSlugs = new Set();
  function takeSlug(preferred, name) {
    let slug = preferred || slugify(name);
    const root = slug;
    let count = 2;
    while (usedSlugs.has(slug)) {
      slug = `${root}-${count++}`;
    }
    usedSlugs.add(slug);
    return slug;
  }

  await prisma.$transaction(
    async (tx) => {
      for (const source of SEEDED_PAGES) {
        const page = await tx.page.create({
          data: {
            title: source.title,
            slug: source.slug,
            status: "published",
            subtitle: source.subtitle || "",
            bannerImage: source.bannerImage || "",
            publishedAt: new Date(),
          },
        });
        for (const revision of ["draft", "published"]) {
          for (const [index, section] of (source.sections || []).entries()) {
            await tx.pageSection.create({
              data: sectionCreate(page.id, revision, section, index),
            });
          }
        }
      }

      let institutionOrder = 0;
      for (const [categoryIndex, category] of institutionSections.entries()) {
        const createdCategory = await tx.institutionCategory.create({
          data: {
            name: category.title,
            slug: slugify(category.title),
            sortOrder: categoryIndex,
          },
        });
        for (const item of category.items) {
          const slug = takeSlug(item.slug, item.name);
          const extra = INSTITUTION_EXTRAS[slug] || {};
          await tx.institution.create({
            data: {
              categoryId: createdCategory.id,
              name: item.name,
              slug,
              description: "",
              address: extra.address || "",
              phone: extra.phone || "",
              email: extra.email || "",
              websiteUrl: extra.websiteUrl || item.href || "",
              imageUrl: `/images/institutions/${item.image}`,
              coverImage: extra.coverImage || "",
              venue: extra.venue || "",
              sortOrder: institutionOrder++,
              isActive: true,
              images: {
                create: (extra.images || []).map((image, index) => ({
                  url: image.url,
                  alt: item.name,
                  caption: image.caption || "",
                  sortOrder: index,
                })),
              },
            },
          });
        }
      }

      for (const [index, community] of communities.entries()) {
        await tx.community.create({
          data: {
            name: community.name,
            slug: takeSlug(null, community.name),
            description: "",
            address: (community.address || []).join("\n"),
            establishedOn: community.date || "",
            imageUrl: community.image || "",
            sortOrder: index,
            isActive: true,
          },
        });
      }

      for (const [index, image] of SEEDED_GALLERY.index.entries()) {
        await tx.galleryImage.create({
          data: {
            title: image.title,
            alt: image.alt,
            caption: image.alt,
            url: image.url,
            sortOrder: index,
            isEnabled: true,
            showOnIndex: true,
          },
        });
      }

      for (const [index, category] of SEEDED_GALLERY.categories.entries()) {
        await tx.galleryCategory.create({
          data: {
            name: category.name,
            slug: category.slug,
            sortOrder: index,
            images: {
              create: category.images.map((image, imageIndex) => ({
                title: image.alt,
                alt: image.alt,
                caption: image.alt,
                url: image.url,
                sortOrder: imageIndex,
                isEnabled: true,
                showOnIndex: false,
              })),
            },
          },
        });
      }

      await tx.contactProfile.create({
        data: {
          id: "default",
          pageTitle: SEEDED_CONTACT.pageTitle,
          bannerImage: SEEDED_CONTACT.bannerImage,
          addressLabel: SEEDED_CONTACT.addressLabel,
          address: SEEDED_CONTACT.address,
          contactLabel: SEEDED_CONTACT.contactLabel,
          hoursLabel: SEEDED_CONTACT.hoursLabel,
          formHeading: SEEDED_CONTACT.formHeading,
          mapEmbedUrl: SEEDED_CONTACT.mapEmbedUrl,
          phones: { create: SEEDED_CONTACT.phones.map((phone, index) => ({ ...phone, sortOrder: index })) },
          emails: { create: SEEDED_CONTACT.emails.map((email, index) => ({ ...email, sortOrder: index })) },
          hours: { create: SEEDED_CONTACT.hours.map((hour, index) => ({ ...hour, sortOrder: index })) },
        },
      });

      await tx.footerProfile.create({
        data: {
          id: 1,
          aboutTitle: SEEDED_FOOTER.aboutTitle,
          aboutBody: SEEDED_FOOTER.aboutBody,
          copyright: SEEDED_FOOTER.copyright,
          phone: SEEDED_FOOTER.phone,
          email: SEEDED_FOOTER.email,
          address: SEEDED_FOOTER.address,
          facebookUrl: SEEDED_FOOTER.facebookUrl,
          twitterUrl: SEEDED_FOOTER.twitterUrl,
          youtubeUrl: SEEDED_FOOTER.youtubeUrl,
          instagramUrl: SEEDED_FOOTER.instagramUrl,
          links: {
            create: SEEDED_FOOTER.links.map((link, index) => ({
              label: link.label,
              href: link.href,
              sortOrder: index,
            })),
          },
        },
      });
    },
    { timeout: 60000 },
  );
}
