import { ModulePlaceholder } from "@/components/admin/ModulePlaceholder";
import { adminNavigation } from "@/lib/config/navigation";

const moduleItem = adminNavigation.find((item) => item.href === "/admin/media");

export const metadata = {
  title: "Media Management",
};

export default function MediaManagementPage() {
  return <ModulePlaceholder title={moduleItem.label} description={moduleItem.description} />;
}
