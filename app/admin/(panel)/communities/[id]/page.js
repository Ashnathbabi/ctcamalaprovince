import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { CommunityForm } from "@/components/admin/cms/CommunityForm";
import { getCommunity } from "@/lib/cms/records";

export const metadata = { title: "Edit community" };
export const dynamic = "force-dynamic";

export default async function EditCommunityPage({ params }) {
  const { id } = await params;
  const community = await getCommunity(id);
  if (!community) notFound();

  return (
    <section>
      <PageHeader title="Edit community" description={community.name} />
      <CommunityForm community={community} />
    </section>
  );
}
