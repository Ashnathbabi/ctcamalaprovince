import { PageHeader } from "@/components/admin/PageHeader";
import { CommunityForm } from "@/components/admin/cms/CommunityForm";

export const metadata = { title: "New community" };

export default function NewCommunityPage() {
  return (
    <section>
      <PageHeader title="New community" description="Add a community with its image, address, and contact details." />
      <CommunityForm />
    </section>
  );
}
