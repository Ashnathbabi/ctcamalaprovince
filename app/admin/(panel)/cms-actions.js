"use server";

import { auth } from "@/auth";
import { ADMIN_ROLE } from "@/lib/auth/roles";
import { publishPage, savePageDraft } from "@/lib/cms/pages";
import {
  deleteCommunity,
  deleteEnquiry,
  deleteGalleryCategory,
  deleteGalleryImage,
  deleteInstitution,
  deleteInstitutionCategory,
  reorderGalleryImages,
  saveCommunity,
  saveContact,
  saveFooter,
  saveGalleryCategory,
  saveGalleryImage,
  saveGalleryImages,
  saveInstitution,
  saveInstitutionCategory,
  setEnquiryRead,
} from "@/lib/cms/records";

async function guard() {
  const session = await auth();
  if (!session?.user || session.user.role !== ADMIN_ROLE) {
    return { ok: false, message: "You need to sign in again." };
  }
  return null;
}

async function run(work) {
  const denied = await guard();
  if (denied) return denied;
  try {
    return await work();
  } catch (error) {
    console.error("CMS action failed");
    return { ok: false, message: "The change could not be saved." };
  }
}

export async function saveDraftAction(slug, payload) {
  return run(() => savePageDraft(slug, payload));
}

export async function publishPageAction(slug) {
  return run(() => publishPage(slug));
}

export async function saveInstitutionAction(payload) {
  return run(() => saveInstitution(payload));
}

export async function deleteInstitutionAction(id) {
  return run(() => deleteInstitution(id));
}

export async function saveInstitutionCategoryAction(payload) {
  return run(() => saveInstitutionCategory(payload));
}

export async function deleteInstitutionCategoryAction(id) {
  return run(() => deleteInstitutionCategory(id));
}

export async function saveCommunityAction(payload) {
  return run(() => saveCommunity(payload));
}

export async function deleteCommunityAction(id) {
  return run(() => deleteCommunity(id));
}

export async function saveGalleryCategoryAction(payload) {
  return run(() => saveGalleryCategory(payload));
}

export async function deleteGalleryCategoryAction(id) {
  return run(() => deleteGalleryCategory(id));
}

export async function saveGalleryImageAction(payload) {
  return run(() => saveGalleryImage(payload));
}

export async function saveGalleryImagesAction(payload) {
  return run(() => saveGalleryImages(payload));
}

export async function deleteGalleryImageAction(id) {
  return run(() => deleteGalleryImage(id));
}

export async function reorderGalleryAction(ids) {
  return run(() => reorderGalleryImages(ids));
}

export async function saveContactAction(payload) {
  return run(() => saveContact(payload));
}

export async function saveFooterAction(payload) {
  return run(() => saveFooter(payload));
}

export async function setEnquiryReadAction(id, isRead) {
  return run(() => setEnquiryRead(id, isRead));
}

export async function deleteEnquiryAction(id) {
  return run(() => deleteEnquiry(id));
}
