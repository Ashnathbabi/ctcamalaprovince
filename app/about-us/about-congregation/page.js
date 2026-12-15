import InnerPageLayout from "../../components/InnerPageLayout";
import { AboutSections } from "@/components/public/AboutSections";
import { getPage } from "@/lib/cms/pages";
import "./AboutCongregation.css";

export const dynamic = "force-dynamic";

export default async function AboutCongregation() {
  const page = await getPage("about-congregation", "published");
  return (
    <InnerPageLayout
      title={page?.title || "About Congregation"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <AboutSections sections={page?.sections || []} variant="congregation" />
    </InnerPageLayout>
  );
}
