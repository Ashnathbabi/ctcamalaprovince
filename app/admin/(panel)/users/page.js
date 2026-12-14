import { ModulePlaceholder } from "@/components/admin/ModulePlaceholder";
import { adminNavigation } from "@/lib/config/navigation";

const moduleItem = adminNavigation.find((item) => item.href === "/admin/users");

export const metadata = {
  title: "User Management",
};

export default function UserManagementPage() {
  return <ModulePlaceholder title={moduleItem.label} description={moduleItem.description} />;
}
