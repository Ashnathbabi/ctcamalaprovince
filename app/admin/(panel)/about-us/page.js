import { ManagedPage } from "@/components/admin/cms/ManagedPage";

export const metadata = { title: "About Us" };
export const dynamic = "force-dynamic";

export default function AboutAdminPage() {
  return (
    <ManagedPage
      slug="about-us"
      title="About Us"
      description="Update the About Us banner, headings, text, images, and section order."
    />
  );
}
