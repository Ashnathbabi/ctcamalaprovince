import { PageHeader } from "@/components/admin/PageHeader";
import { ContactEditor } from "@/components/admin/cms/ContactEditor";
import { Pager, queryHref } from "@/components/admin/cms/Pager";
import { getContact, getFooter, searchEnquiries } from "@/lib/cms/records";

export const metadata = { title: "Contact Us" };
export const dynamic = "force-dynamic";

export default async function ContactAdminPage({ searchParams }) {
  const query = await searchParams;
  const [contact, footer, enquiries] = await Promise.all([
    getContact(),
    getFooter(),
    searchEnquiries(query),
  ]);

  return (
    <section>
      <PageHeader
        title="Contact Us"
        description="Update the provincial house details, office hours, map, footer, and review enquiries."
      />
      <ContactEditor contact={contact} footer={footer} enquiries={enquiries} />
      <Pager
        page={enquiries.page}
        pages={enquiries.pages}
        makeHref={(pageNumber) => queryHref("/admin/contact", { q: enquiries.q, status: enquiries.status }, pageNumber)}
      />
    </section>
  );
}
