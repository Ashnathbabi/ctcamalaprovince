import { ModulePlaceholder } from "@/components/admin/ModulePlaceholder";
import { adminNavigation } from "@/lib/config/navigation";

const moduleItem = adminNavigation.find((item) => item.href === "/admin/website-settings");

export const metadata = {
  title: "Website Settings",
};

export default function WebsiteSettingsPage() {
  return <ModulePlaceholder title={moduleItem.label} description={moduleItem.description} />;
}
