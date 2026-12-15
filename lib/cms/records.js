import { revalidatePath } from "next/cache";
import { getPrisma } from "@/lib/db/prisma";
import { PAGE_SIZE } from "./constants";
import { ensureCmsSeed } from "./seed";
import { SEEDED_CONTACT, SEEDED_FOOTER } from "./page-seed";
import { communities as fallbackCommunities } from "./initial-communities";
import { institutionSections } from "./initial-institutions";
import { INSTITUTION_EXTRAS } from "./page-seed";
import {
  isEmail,
  plainBlock,
  plainText,
  safeImageUrl,
  safeMapUrl,
  safeUrl,
  sanitizeRichText,
  slugify,
} from "./text";

function paging(query) {
  const page = Math.max(1, Number.parseInt(query?.page, 10) || 1);
  const q = plainText(query?.q, 100);
  const status = query?.status === "inactive" ? "inactive" : query?.status === "active" ? "active" : "";
  return { page, q, status, skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE };
}

async function database() {
  await ensureCmsSeed();
  return getPrisma();
}

function institutionCard(record) {
  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    description: record.description,
    address: record.address,
    phone: record.phone,
    email: record.email,
    websiteUrl: record.websiteUrl,
    imageUrl: record.imageUrl,
    coverImage: record.coverImage || record.imageUrl,
    venue: record.venue,
    sortOrder: record.sortOrder,
    isActive: record.isActive,
    categoryId: record.categoryId,
    categoryName: record.category?.name || "",
    categorySlug: record.category?.slug || "",
    images: (record.images || []).map((image) => ({
      id: image.id,
      url: image.url,
      alt: image.alt,
      caption: image.caption,
      sortOrder: image.sortOrder,
    })),
  };
}

export async function listInstitutionCategories() {
  const prisma = await database();
  if (!prisma) return [];
  const categories = await prisma.institutionCategory.findMany({
    orderBy: { sortOrder: "asc" },
  });
  return categories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    sortOrder: category.sortOrder,
  }));
}

export async function getPublicInstitutions() {
  try {
    const prisma = await database();
    if (!prisma) {
      return fallbackInstitutionGroups();
    }
    const categories = await prisma.institutionCategory.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        institutions: {
          where: { isActive: true },
          orderBy: { sortOrder: "asc" },
        },
      },
    });
    return {
      groups: categories
        .filter((category) => category.institutions.length > 0)
        .map((category) => ({
          id: category.id,
          title: category.name,
          items: category.institutions.map((item) => ({
            id: item.id,
            name: item.name,
            slug: item.slug,
            image: item.imageUrl,
          })),
        })),
    };
  } catch (error) {
    console.error("Unable to load institutions");
    return fallbackInstitutionGroups();
  }
}

function fallbackInstitutionGroups() {
  return {
    groups: institutionSections.map((section) => ({
      id: section.title,
      title: section.title,
      items: section.items.map((item) => ({
        id: item.slug || item.name,
        name: item.name,
        slug: item.slug || "",
        image: `/images/institutions/${item.image}`,
      })),
    })),
  };
}

export async function getInstitutionBySlug(slug) {
  const prisma = await database();
  if (!prisma) {
    const extra = INSTITUTION_EXTRAS[slug];
    if (!extra) return null;
    return {
      name: "Little Champion School (CBSE), Kalladivilai",
      slug,
      imageUrl: "/images/institutions/littlechampion_kalladivillai.png",
      coverImage: extra.coverImage,
      venue: extra.venue,
      address: extra.address,
      email: extra.email,
      phone: extra.phone,
      websiteUrl: extra.websiteUrl,
      description: "",
      images: extra.images.map((image, index) => ({
        id: String(index),
        url: image.url,
        alt: "Gallery",
        caption: image.caption,
      })),
    };
  }
  const record = await prisma.institution.findFirst({
    where: { slug, isActive: true },
    include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
  });
  return record ? institutionCard(record) : null;
}

export async function searchInstitutions(query) {
  const prisma = await database();
  const { page, q, status, skip, take } = paging(query);
  if (!prisma) {
    return { items: [], total: 0, page, pages: 1, q, status, categories: [] };
  }
  const where = {};
  if (q) where.name = { contains: q };
  if (query?.category) where.categoryId = String(query.category);
  if (status === "active") where.isActive = true;
  if (status === "inactive") where.isActive = false;
  const [total, items, categories] = await Promise.all([
    prisma.institution.count({ where }),
    prisma.institution.findMany({
      where,
      include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      skip,
      take,
    }),
    prisma.institutionCategory.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  return {
    items: items.map(institutionCard),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / take)),
    q,
    status,
    category: query?.category || "",
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      sortOrder: category.sortOrder,
      isActive: category.isActive,
    })),
  };
}

export async function getInstitution(id) {
  const prisma = await database();
  if (!prisma || !id) return null;
  const record = await prisma.institution.findUnique({
    where: { id },
    include: { category: true, images: { orderBy: { sortOrder: "asc" } } },
  });
  return record ? institutionCard(record) : null;
}

async function uniqueSlug(tx, delegate, base, currentId) {
  let slug = slugify(base);
  let count = 2;
  const root = slug;
  while (true) {
    const existing = await tx[delegate].findUnique({ where: { slug } });
    if (!existing || existing.id === currentId) return slug;
    slug = `${root.slice(0, 140)}-${count++}`;
  }
}

export async function saveInstitution(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const name = plainText(input?.name, 300);
  if (!name) return { ok: false, message: "Institution name is required." };
  const categoryId = plainText(input?.categoryId, 80);
  const category = await prisma.institutionCategory.findUnique({ where: { id: categoryId } });
  if (!category) return { ok: false, message: "Choose an institution category." };

  const images = Array.isArray(input?.images) ? input.images.slice(0, 24) : [];
  const data = {
    categoryId,
    name,
    description: sanitizeRichText(input?.description),
    address: plainBlock(input?.address, 1000),
    phone: plainText(input?.phone, 80),
    email: plainText(input?.email, 200),
    websiteUrl: safeUrl(input?.websiteUrl),
    imageUrl: safeImageUrl(input?.imageUrl),
    coverImage: safeImageUrl(input?.coverImage),
    venue: plainText(input?.venue, 300),
    sortOrder: Number.isFinite(Number(input?.sortOrder)) ? Number(input.sortOrder) : 0,
    isActive: input?.isActive !== false,
  };
  if (data.email && !isEmail(data.email)) {
    return { ok: false, message: "Enter a valid email address." };
  }

  const id = plainText(input?.id, 80);
  const saved = await prisma.$transaction(async (tx) => {
    const slug = await uniqueSlug(tx, "institution", input?.slug || name, id);
    if (id) {
      await tx.institutionImage.deleteMany({ where: { institutionId: id } });
      return tx.institution.update({
        where: { id },
        data: {
          ...data,
          slug,
          images: {
            create: images
              .map((image, index) => ({
                url: safeImageUrl(image?.url),
                alt: plainText(image?.alt || name, 300),
                caption: plainText(image?.caption, 300),
                sortOrder: index,
              }))
              .filter((image) => image.url),
          },
        },
      });
    }
    return tx.institution.create({
      data: {
        ...data,
        slug,
        images: {
          create: images
            .map((image, index) => ({
              url: safeImageUrl(image?.url),
              alt: plainText(image?.alt || name, 300),
              caption: plainText(image?.caption, 300),
              sortOrder: index,
            }))
            .filter((image) => image.url),
        },
      },
    });
  });

  revalidatePath("/Institutions");
  revalidatePath(`/Institutions/${saved.slug}`);
  return { ok: true, message: "Institution saved.", id: saved.id };
}

export async function deleteInstitution(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const record = await prisma.institution.findUnique({ where: { id } });
  if (!record) return { ok: false, message: "Institution not found." };
  await prisma.institution.delete({ where: { id } });
  revalidatePath("/Institutions");
  revalidatePath(`/Institutions/${record.slug}`);
  return { ok: true, message: "Institution deleted." };
}

export async function saveInstitutionCategory(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const name = plainText(input?.name, 200);
  if (!name) return { ok: false, message: "Category name is required." };
  const count = await prisma.institutionCategory.count();
  const id = plainText(input?.id, 80);
  if (id) {
    const slug = await uniqueSlug(prisma, "institutionCategory", name, id);
    await prisma.institutionCategory.update({
      where: { id },
      data: { name, slug, isActive: input?.isActive !== false },
    });
  } else {
    const slug = await uniqueSlug(prisma, "institutionCategory", name, "");
    await prisma.institutionCategory.create({
      data: { name, slug, sortOrder: count, isActive: true },
    });
  }
  revalidatePath("/Institutions");
  return { ok: true, message: "Category saved." };
}

export async function deleteInstitutionCategory(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const count = await prisma.institution.count({ where: { categoryId: id } });
  if (count > 0) {
    return { ok: false, message: "Move or delete the institutions in this category first." };
  }
  await prisma.institutionCategory.delete({ where: { id } });
  revalidatePath("/Institutions");
  return { ok: true, message: "Category deleted." };
}

function communityCard(record) {
  return {
    id: record.id,
    name: record.name,
    slug: record.slug,
    description: record.description,
    address: record.address,
    phone: record.phone,
    email: record.email,
    establishedOn: record.establishedOn,
    imageUrl: record.imageUrl,
    sortOrder: record.sortOrder,
    isActive: record.isActive,
    images: (record.images || []).map((image) => ({
      id: image.id,
      url: image.url,
      alt: image.alt,
      caption: image.caption,
    })),
  };
}

export async function getPublicCommunities() {
  try {
    const prisma = await database();
    if (!prisma) {
      return fallbackCommunities.map((community, index) => ({
        id: String(index),
        name: community.name,
        establishedOn: community.date,
        imageUrl: community.image,
        address: (community.address || []).join("\n"),
        description: "",
      }));
    }
    const records = await prisma.community.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    });
    return records.map(communityCard);
  } catch (error) {
    console.error("Unable to load communities");
    return [];
  }
}

export async function searchCommunities(query) {
  const prisma = await database();
  const { page, q, status, skip, take } = paging(query);
  if (!prisma) return { items: [], total: 0, page, pages: 1, q, status };
  const where = {};
  if (q) where.name = { contains: q };
  if (status === "active") where.isActive = true;
  if (status === "inactive") where.isActive = false;
  const [total, items] = await Promise.all([
    prisma.community.count({ where }),
    prisma.community.findMany({
      where,
      include: { images: { orderBy: { sortOrder: "asc" } } },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      skip,
      take,
    }),
  ]);
  return {
    items: items.map(communityCard),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / take)),
    q,
    status,
  };
}

export async function getCommunity(id) {
  const prisma = await database();
  if (!prisma || !id) return null;
  const record = await prisma.community.findUnique({
    where: { id },
    include: { images: { orderBy: { sortOrder: "asc" } } },
  });
  return record ? communityCard(record) : null;
}

export async function saveCommunity(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const name = plainText(input?.name, 300);
  if (!name) return { ok: false, message: "Community name is required." };
  const email = plainText(input?.email, 200);
  if (email && !isEmail(email)) return { ok: false, message: "Enter a valid email address." };
  const images = Array.isArray(input?.images) ? input.images.slice(0, 12) : [];
  const data = {
    name,
    description: sanitizeRichText(input?.description),
    address: plainBlock(input?.address, 1000),
    phone: plainText(input?.phone, 80),
    email,
    establishedOn: plainText(input?.establishedOn, 80),
    imageUrl: safeImageUrl(input?.imageUrl),
    sortOrder: Number.isFinite(Number(input?.sortOrder)) ? Number(input.sortOrder) : 0,
    isActive: input?.isActive !== false,
  };
  const id = plainText(input?.id, 80);
  const saved = await prisma.$transaction(async (tx) => {
    const slug = await uniqueSlug(tx, "community", input?.slug || name, id);
    const imageData = images
      .map((image, index) => ({
        url: safeImageUrl(image?.url),
        alt: plainText(image?.alt || name, 300),
        caption: plainText(image?.caption, 300),
        sortOrder: index,
      }))
      .filter((image) => image.url);
    if (id) {
      await tx.communityImage.deleteMany({ where: { communityId: id } });
      return tx.community.update({
        where: { id },
        data: { ...data, slug, images: { create: imageData } },
      });
    }
    return tx.community.create({ data: { ...data, slug, images: { create: imageData } } });
  });
  revalidatePath("/communities");
  return { ok: true, message: "Community saved.", id: saved.id };
}

export async function deleteCommunity(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  await prisma.community.delete({ where: { id } });
  revalidatePath("/communities");
  return { ok: true, message: "Community deleted." };
}

export async function getPublicGallery() {
  try {
    const prisma = await database();
    if (!prisma) return { images: [], categories: [] };
    const [images, categories] = await Promise.all([
      prisma.galleryImage.findMany({
        where: { isEnabled: true, showOnIndex: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.galleryCategory.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);
    return {
      images: images.map(galleryCard),
      categories: categories.map((category) => ({
        id: category.id,
        name: category.name,
        slug: category.slug,
        href: `/gallery/${category.slug}`,
      })),
    };
  } catch (error) {
    console.error("Unable to load gallery");
    return { images: [], categories: [] };
  }
}

export async function getPublicGalleryCategory(slug) {
  const prisma = await database();
  if (!prisma) return null;
  const category = await prisma.galleryCategory.findFirst({
    where: { slug, isActive: true },
    include: {
      images: { where: { isEnabled: true }, orderBy: { sortOrder: "asc" } },
    },
  });
  if (!category) return null;
  const categories = await prisma.galleryCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  return {
    title: category.name,
    slug: category.slug,
    description: category.description,
    images: category.images.map(galleryCard),
    categories: categories.map((item) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
    })),
  };
}

function galleryCard(image) {
  return {
    id: image.id,
    categoryId: image.categoryId || "",
    title: image.title,
    description: image.description,
    caption: image.caption,
    alt: image.alt || image.title,
    url: image.url,
    sortOrder: image.sortOrder,
    isEnabled: image.isEnabled,
    showOnIndex: image.showOnIndex,
  };
}

export async function getGalleryBoard() {
  const prisma = await database();
  if (!prisma) return { images: [], categories: [] };
  const [images, categories] = await Promise.all([
    prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
    prisma.galleryCategory.findMany({
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { images: true } } },
    }),
  ]);
  return {
    images: images.map(galleryCard),
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      sortOrder: category.sortOrder,
      isActive: category.isActive,
      imageCount: category._count.images,
    })),
  };
}

export async function getGalleryAdmin(query) {
  const prisma = await database();
  const { page, q, skip, take } = paging(query);
  if (!prisma) {
    return { images: [], categories: [], total: 0, page, pages: 1, q, category: "" };
  }
  const where = {};
  if (q) where.title = { contains: q };
  if (query?.category === "index") where.showOnIndex = true;
  else if (query?.category) where.categoryId = String(query.category);
  if (query?.status === "disabled") where.isEnabled = false;
  if (query?.status === "enabled") where.isEnabled = true;
  const [total, images, categories] = await Promise.all([
    prisma.galleryImage.count({ where }),
    prisma.galleryImage.findMany({
      where,
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      skip,
      take,
    }),
    prisma.galleryCategory.findMany({ orderBy: { sortOrder: "asc" }, include: { _count: { select: { images: true } } } }),
  ]);
  return {
    images: images.map(galleryCard),
    categories: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      description: category.description,
      sortOrder: category.sortOrder,
      isActive: category.isActive,
      imageCount: category._count.images,
    })),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / take)),
    q,
    category: query?.category || "",
    status: query?.status || "",
  };
}

export async function saveGalleryCategory(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const name = plainText(input?.name, 200);
  if (!name) return { ok: false, message: "Category name is required." };
  const id = plainText(input?.id, 80);
  const description = plainBlock(input?.description, 2000);
  const isActive = input?.isActive !== false;
  if (id) {
    const slug = await uniqueSlug(prisma, "galleryCategory", input?.slug || name, id);
    await prisma.galleryCategory.update({ where: { id }, data: { name, slug, description, isActive } });
  } else {
    const count = await prisma.galleryCategory.count();
    const slug = await uniqueSlug(prisma, "galleryCategory", name, "");
    await prisma.galleryCategory.create({ data: { name, slug, description, isActive, sortOrder: count } });
  }
  revalidatePath("/gallery");
  revalidatePath("/gallery", "layout");
  return { ok: true, message: "Gallery category saved." };
}

export async function deleteGalleryCategory(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  await prisma.galleryCategory.delete({ where: { id } });
  revalidatePath("/gallery");
  revalidatePath("/gallery", "layout");
  return { ok: true, message: "Gallery category deleted." };
}

export async function saveGalleryImage(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const url = safeImageUrl(input?.url);
  if (!url) return { ok: false, message: "An image file is required." };
  const categoryId = plainText(input?.categoryId, 80);
  const data = {
    title: plainText(input?.title, 300),
    description: plainBlock(input?.description, 2000),
    caption: plainText(input?.caption, 300),
    alt: plainText(input?.alt || input?.title, 300),
    url,
    sortOrder: Number.isFinite(Number(input?.sortOrder)) ? Number(input.sortOrder) : 0,
    isEnabled: input?.isEnabled !== false,
    showOnIndex: Boolean(input?.showOnIndex),
    categoryId: categoryId || null,
  };
  if (data.categoryId) {
    const category = await prisma.galleryCategory.findUnique({ where: { id: data.categoryId } });
    if (!category) return { ok: false, message: "Choose a valid gallery category." };
  }
  const id = plainText(input?.id, 80);
  const saved = id
    ? await prisma.galleryImage.update({ where: { id }, data })
    : await prisma.galleryImage.create({ data });
  revalidatePath("/gallery");
  revalidatePath("/gallery", "layout");
  return { ok: true, message: "Gallery image saved.", id: saved.id };
}

export async function saveGalleryImages(inputs) {
  const list = Array.isArray(inputs) ? inputs.slice(0, 20) : [];
  for (const input of list) {
    const result = await saveGalleryImage(input);
    if (!result.ok) return result;
  }
  return { ok: true, message: list.length === 1 ? "Gallery image saved." : "Gallery images saved." };
}

export async function deleteGalleryImage(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  await prisma.galleryImage.delete({ where: { id } });
  revalidatePath("/gallery");
  revalidatePath("/gallery", "layout");
  return { ok: true, message: "Gallery image deleted." };
}

export async function reorderGalleryImages(ids) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const list = Array.isArray(ids) ? ids.map((id) => plainText(id, 80)).filter(Boolean) : [];
  await prisma.$transaction(
    list.map((id, index) => prisma.galleryImage.update({ where: { id }, data: { sortOrder: index } })),
  );
  revalidatePath("/gallery");
  revalidatePath("/gallery", "layout");
  return { ok: true, message: "Gallery order saved." };
}

function contactFallback() {
  return {
    ...SEEDED_CONTACT,
    phones: SEEDED_CONTACT.phones.map((phone, index) => ({ id: `phone-${index}`, ...phone })),
    emails: SEEDED_CONTACT.emails.map((email, index) => ({ id: `email-${index}`, ...email })),
    hours: SEEDED_CONTACT.hours.map((hour, index) => ({ id: `hour-${index}`, ...hour })),
  };
}

export async function getContact() {
  try {
    const prisma = await database();
    if (!prisma) return contactFallback();
    const profile = await prisma.contactProfile.findUnique({
      where: { id: "default" },
      include: {
        phones: { orderBy: { sortOrder: "asc" } },
        emails: { orderBy: { sortOrder: "asc" } },
        hours: { orderBy: { sortOrder: "asc" } },
      },
    });
    if (!profile) return contactFallback();
    return {
      pageTitle: profile.pageTitle,
      bannerImage: profile.bannerImage,
      addressLabel: profile.addressLabel,
      address: profile.address,
      contactLabel: profile.contactLabel,
      hoursLabel: profile.hoursLabel,
      formHeading: profile.formHeading,
      mapEmbedUrl: profile.mapEmbedUrl,
      phones: profile.phones.map((phone) => ({ id: phone.id, label: phone.label, number: phone.number })),
      emails: profile.emails.map((email) => ({ id: email.id, label: email.label, address: email.address })),
      hours: profile.hours.map((hour) => ({ id: hour.id, label: hour.label, value: hour.value })),
    };
  } catch (error) {
    console.error("Unable to load contact details");
    return contactFallback();
  }
}

export async function saveContact(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const phones = (Array.isArray(input?.phones) ? input.phones : [])
    .map((phone) => ({ label: plainText(phone?.label, 80) || "Mobile", number: plainText(phone?.number, 40) }))
    .filter((phone) => phone.number)
    .slice(0, 8);
  const emails = (Array.isArray(input?.emails) ? input.emails : [])
    .map((email) => ({ label: plainText(email?.label, 80) || "Mail", address: plainText(email?.address, 200) }))
    .filter((email) => email.address)
    .slice(0, 8);
  if (emails.some((email) => !isEmail(email.address))) {
    return { ok: false, message: "Enter a valid email address." };
  }
  const hours = (Array.isArray(input?.hours) ? input.hours : [])
    .map((hour) => ({ label: plainText(hour?.label, 120), value: plainText(hour?.value, 120) }))
    .filter((hour) => hour.label || hour.value)
    .slice(0, 8);

  await prisma.$transaction(async (tx) => {
    await tx.contactPhone.deleteMany({ where: { profileId: "default" } });
    await tx.contactEmail.deleteMany({ where: { profileId: "default" } });
    await tx.contactHour.deleteMany({ where: { profileId: "default" } });
    await tx.contactProfile.upsert({
      where: { id: "default" },
      create: { id: "default" },
      update: {},
    });
    await tx.contactProfile.update({
      where: { id: "default" },
      data: {
        pageTitle: plainText(input?.pageTitle, 200) || "Contact US",
        bannerImage: safeImageUrl(input?.bannerImage),
        addressLabel: plainText(input?.addressLabel, 200) || "Provincial House Address",
        address: plainBlock(input?.address, 1000),
        contactLabel: plainText(input?.contactLabel, 200) || "Contact Info",
        hoursLabel: plainText(input?.hoursLabel, 200) || "Work Timer",
        formHeading: plainBlock(input?.formHeading, 500),
        mapEmbedUrl: safeMapUrl(input?.mapEmbedUrl),
        phones: { create: phones.map((phone, index) => ({ ...phone, sortOrder: index })) },
        emails: { create: emails.map((email, index) => ({ ...email, sortOrder: index })) },
        hours: { create: hours.map((hour, index) => ({ ...hour, sortOrder: index })) },
      },
    });
  });
  revalidatePath("/contact-us");
  revalidatePath("/", "layout");
  return { ok: true, message: "Contact details published." };
}

export async function searchEnquiries(query) {
  const prisma = await database();
  const { page, q, skip, take } = paging(query);
  if (!prisma) return { items: [], total: 0, page, pages: 1, q };
  const where = q
    ? {
        OR: [
          { name: { contains: q } },
          { email: { contains: q } },
          { subject: { contains: q } },
        ],
      }
    : {};
  if (query?.status === "unread") where.isRead = false;
  if (query?.status === "read") where.isRead = true;
  const [total, items] = await Promise.all([
    prisma.contactEnquiry.count({ where }),
    prisma.contactEnquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
  ]);
  return {
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      email: item.email,
      phone: item.phone,
      subject: item.subject,
      message: item.message,
      isRead: item.isRead,
      createdAt: item.createdAt.toISOString(),
    })),
    total,
    page,
    pages: Math.max(1, Math.ceil(total / take)),
    q,
    status: query?.status || "",
  };
}

export async function createEnquiry(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "The contact form is unavailable right now." };
  const name = plainText(input?.name, 160);
  const email = plainText(input?.email, 200);
  const phone = plainText(input?.phone, 40);
  const subject = plainText(input?.subject, 200);
  const message = plainBlock(input?.message, 4000);
  if (!name || !email || !phone || !subject || !message) {
    return { ok: false, message: "Complete every field before sending." };
  }
  if (!isEmail(email)) return { ok: false, message: "Enter a valid email address." };
  await prisma.contactEnquiry.create({ data: { name, email, phone, subject, message } });
  return { ok: true, message: "Your message has been sent." };
}

export async function setEnquiryRead(id, isRead) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  await prisma.contactEnquiry.update({ where: { id }, data: { isRead: Boolean(isRead) } });
  return { ok: true, message: isRead ? "Enquiry marked as read." : "Enquiry marked as unread." };
}

export async function deleteEnquiry(id) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  await prisma.contactEnquiry.delete({ where: { id } });
  return { ok: true, message: "Enquiry deleted." };
}

export async function getFooter() {
  try {
    const prisma = await database();
    if (!prisma) return { ...SEEDED_FOOTER };
    const footer = await prisma.footerProfile.findUnique({
      where: { id: 1 },
      include: { links: { orderBy: { sortOrder: "asc" } } },
    });
    if (!footer) return { ...SEEDED_FOOTER };
    return {
      aboutTitle: footer.aboutTitle,
      aboutBody: footer.aboutBody,
      copyright: footer.copyright,
      phone: footer.phone,
      email: footer.email,
      address: footer.address,
      facebookUrl: footer.facebookUrl,
      twitterUrl: footer.twitterUrl,
      youtubeUrl: footer.youtubeUrl,
      instagramUrl: footer.instagramUrl,
      links: footer.links.map((link) => ({ id: link.id, label: link.label, href: link.href })),
    };
  } catch (error) {
    console.error("Unable to load footer");
    return { ...SEEDED_FOOTER };
  }
}

export async function saveFooter(input) {
  const prisma = await database();
  if (!prisma) return { ok: false, message: "Database is not configured." };
  const links = (Array.isArray(input?.links) ? input.links : [])
    .map((link) => ({ label: plainText(link?.label, 120), href: safeUrl(link?.href) }))
    .filter((link) => link.label && link.href)
    .slice(0, 12);
  const email = plainText(input?.email, 200);
  if (email && !isEmail(email)) return { ok: false, message: "Enter a valid footer email address." };
  await prisma.$transaction(async (tx) => {
    await tx.footerLink.deleteMany({ where: { footerId: 1 } });
    await tx.footerProfile.upsert({
      where: { id: 1 },
      create: { id: 1 },
      update: {},
    });
    await tx.footerProfile.update({
      where: { id: 1 },
      data: {
        aboutTitle: plainText(input?.aboutTitle, 200) || "About Province",
        aboutBody: plainBlock(input?.aboutBody, 2000),
        copyright: plainText(input?.copyright, 300),
        phone: plainText(input?.phone, 120),
        email,
        address: plainBlock(input?.address, 500),
        facebookUrl: safeUrl(input?.facebookUrl),
        twitterUrl: safeUrl(input?.twitterUrl),
        youtubeUrl: safeUrl(input?.youtubeUrl),
        instagramUrl: safeUrl(input?.instagramUrl),
        links: { create: links.map((link, index) => ({ ...link, sortOrder: index })) },
      },
    });
  });
  revalidatePath("/", "layout");
  return { ok: true, message: "Footer published." };
}
