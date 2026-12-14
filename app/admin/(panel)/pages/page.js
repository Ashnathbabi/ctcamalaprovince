import { ModulePlaceholder } from "@/components/admin/ModulePlaceholder";
import { adminNavigation } from "@/lib/config/navigation";

const moduleItem = adminNavigation.find((item) => item.href === "/admin/pages");

export const metadata = {
  title: "Page Management",
};

export default function PageManagementPage() {
  return <ModulePlaceholder title={moduleItem.label} description={moduleItem.description} />;
}
