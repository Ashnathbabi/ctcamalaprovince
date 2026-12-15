import { PageHeader } from "@/components/admin/PageHeader";
import { InstitutionForm } from "@/components/admin/cms/InstitutionForm";
import { listInstitutionCategories } from "@/lib/cms/records";

export const metadata = { title: "New institution" };
export const dynamic = "force-dynamic";

export default async function NewInstitutionPage() {
  const categories = await listInstitutionCategories();
  return (
    <section>
      <PageHeader title="New institution" description="Create an institution and choose where it appears." />
      <InstitutionForm categories={categories} />
    </section>
  );
}
