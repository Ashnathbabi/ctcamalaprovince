import { PageHeader } from "@/components/admin/PageHeader";
import { GalleryManager } from "@/components/admin/cms/GalleryManager";
import { PageBannerForm } from "@/components/admin/cms/PageBannerForm";
import { getPage } from "@/lib/cms/pages";
import { getGalleryBoard } from "@/lib/cms/records";

export const metadata = { title: "Gallery" };
export const dynamic = "force-dynamic";

export default async function GalleryAdminPage() {
  const [page, board] = await Promise.all([
    getPage("gallery", "draft"),
    getGalleryBoard(),
  ]);

  return (
    <section>
      <PageHeader
        title="Gallery"
        description="Manage gallery categories, upload images, and control what visitors see."
      />
      <PageBannerForm slug="gallery" page={page} />
      <GalleryManager board={board} />
    </section>
  );
}
