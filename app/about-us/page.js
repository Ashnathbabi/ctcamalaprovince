import InnerPageLayout from "../components/InnerPageLayout";
import { AboutSections } from "@/components/public/AboutSections";
import { getPage } from "@/lib/cms/pages";
import "./AboutUs.css";

export const dynamic = "force-dynamic";

export default async function AboutUs() {
  const page = await getPage("about-us", "published");
  return (
    <InnerPageLayout
      title={page?.title || "About Us"}
      backgroundImage={page?.bannerImage || "/images/breadcrumb/about-bg.jpg"}
    >
      <AboutSections sections={page?.sections || []} variant="about" />
    </InnerPageLayout>
  );
}
