import { PageHeader } from "@/components/admin/PageHeader";

export const metadata = { title: "User Management" };

export default function UserManagementPage() {
  return (
    <section>
      <PageHeader
        title="User Management"
        description="Administrator access continues to use the existing login. Password changes are available in General Settings."
      />
    </section>
  );
}
