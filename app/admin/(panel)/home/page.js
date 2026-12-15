import { ManagedPage } from "@/components/admin/cms/ManagedPage";

export const metadata = { title: "Home" };
export const dynamic = "force-dynamic";

export default function HomeAdminPage() {
  return (
    <ManagedPage
      slug="home"
      title="Home"
      description="Edit homepage sections, then save a draft or publish the live page."
      showBanner={false}
    />
  );
}
