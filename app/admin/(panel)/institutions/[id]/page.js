import { notFound } from "next/navigation";
import { PageHeader } from "@/components/admin/PageHeader";
import { InstitutionForm } from "@/components/admin/cms/InstitutionForm";
import { getInstitution, listInstitutionCategories } from "@/lib/cms/records";

export const metadata = { title: "Edit institution" };
export const dynamic = "force-dynamic";

export default async function EditInstitutionPage({ params }) {
  const { id } = await params;
  const [institution, categories] = await Promise.all([
    getInstitution(id),
    listInstitutionCategories(),
  ]);
  if (!institution) notFound();

  return (
    <section>
      <PageHeader title="Edit institution" description={institution.name} />
      <InstitutionForm categories={categories} institution={institution} />
    </section>
  );
}
