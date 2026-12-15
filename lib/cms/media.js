import { randomBytes } from "crypto";
import { mkdir, writeFile, unlink } from "fs/promises";
import path from "path";
import { getPrisma } from "@/lib/db/prisma";

const TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

const MAX_BYTES = 5 * 1024 * 1024;

function matchesSignature(bytes, mimeType) {
  if (mimeType === "image/jpeg") {
    return bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      bytes.length > 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    const head = Buffer.from(bytes.subarray(0, 12)).toString("ascii");
    return head.startsWith("RIFF") && head.slice(8, 12) === "WEBP";
  }
  return false;
}

export async function storeImageUpload(file) {
  if (!file || typeof file.arrayBuffer !== "function") {
    throw new Error("Choose an image to upload.");
  }
  if (file.size <= 0 || file.size > MAX_BYTES) {
    throw new Error("Images must be smaller than 5 MB.");
  }

  const mimeType = String(file.type || "").toLowerCase();
  const extension = TYPES[mimeType];
  if (!extension) {
    throw new Error("Upload a JPG, PNG, or WebP image.");
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!matchesSignature(bytes, mimeType)) {
    throw new Error("The file contents do not match an allowed image type.");
  }

  const now = new Date();
  const folder = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}`;
  const filename = `${Date.now()}-${randomBytes(8).toString("hex")}.${extension}`;
  const relativeDir = path.join("uploads", folder);
  const absoluteDir = path.join(process.cwd(), "public", relativeDir);
  await mkdir(absoluteDir, { recursive: true });
  await writeFile(path.join(absoluteDir, filename), bytes);

  const url = `/${relativeDir.replaceAll("\\", "/")}/${filename}`;
  const prisma = await getPrisma();
  if (prisma) {
    await prisma.mediaAsset.create({
      data: {
        filename,
        originalName: String(file.name || filename).slice(0, 255),
        url,
        mimeType,
        sizeBytes: bytes.length,
      },
    });
  }

  return { url, filename, mimeType, sizeBytes: bytes.length };
}

export async function removeUploadedFile(url) {
  const value = String(url || "");
  if (!value.startsWith("/uploads/") || value.includes("..")) {
    return;
  }
  const absolute = path.join(process.cwd(), "public", value.replace(/^\//, ""));
  const uploadsRoot = path.join(process.cwd(), "public", "uploads");
  if (!absolute.startsWith(uploadsRoot)) {
    return;
  }
  await unlink(absolute).catch(() => {});
  const prisma = await getPrisma();
  if (prisma) {
    await prisma.mediaAsset.deleteMany({ where: { url: value } });
  }
}
