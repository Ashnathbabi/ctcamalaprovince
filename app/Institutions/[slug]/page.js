import { notFound } from "next/navigation";
import InnerPageLayout from "../../components/InnerPageLayout";
import { InstitutionDetail } from "@/components/public/InstitutionDetail";
import { getPage } from "@/lib/cms/pages";
import { getInstitutionBySlug } from "@/lib/cms/records";
import "./InstitutionDetails.css";

export const dynamic = "force-dynamic";

export default async function InstitutionPage({ params }) {
  const { slug } = await params;
  const [page, institution] = await Promise.all([
    getPage("institutions", "published"),
    getInstitutionBySlug(slug),
  ]);

  if (!institution) {
    notFound();
  }

  return (
    <InnerPageLayout
      title={page?.title || "Institutions"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <InstitutionDetail institution={institution} />
    </InnerPageLayout>
  );
}
