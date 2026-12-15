import InnerPageLayout from "../components/InnerPageLayout";
import { GalleryBoard } from "@/components/public/GalleryBoard";
import { getPage } from "@/lib/cms/pages";
import { getPublicGallery } from "@/lib/cms/records";
import "./Gallery.css";

export const dynamic = "force-dynamic";

export default async function Gallery() {
  const [page, gallery] = await Promise.all([
    getPage("gallery", "published"),
    getPublicGallery(),
  ]);

  return (
    <InnerPageLayout
      title={page?.title || "Gallery"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <GalleryBoard title={page?.title || "Gallery"} images={gallery.images} categories={gallery.categories} />
    </InnerPageLayout>
  );
}
