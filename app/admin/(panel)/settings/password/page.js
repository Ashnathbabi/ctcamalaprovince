import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { PageHeader } from "@/components/admin/PageHeader";

export const metadata = {
  title: "Change Password",
};

export default function ChangePasswordPage() {
  return (
    <section>
      <PageHeader
        title="Change Password"
        description="Update the password for your administrator account."
      />
      <ChangePasswordForm />
    </section>
  );
}
