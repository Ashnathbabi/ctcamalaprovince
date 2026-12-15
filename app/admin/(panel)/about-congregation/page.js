import { ManagedPage } from "@/components/admin/cms/ManagedPage";

export const metadata = { title: "About Congregation" };
export const dynamic = "force-dynamic";

export default function CongregationAdminPage() {
  return (
    <ManagedPage
      slug="about-congregation"
      title="About Congregation"
      description="Update the congregation history, images, and additional sections."
    />
  );
}
