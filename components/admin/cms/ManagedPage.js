import { PageHeader } from "@/components/admin/PageHeader";
import { getPage } from "@/lib/cms/pages";
import { SectionBuilder } from "./SectionBuilder";

export async function ManagedPage({ slug, title, description, showBanner = true }) {
  const page = await getPage(slug, "draft");

  return (
    <section>
      <PageHeader title={title} description={description} />
      <SectionBuilder
        slug={slug}
        page={page}
        previewHref={`/admin/preview/${slug}`}
        showBanner={showBanner}
      />
    </section>
  );
}
