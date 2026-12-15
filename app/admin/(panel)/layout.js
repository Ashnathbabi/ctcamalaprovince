
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdministrator } from "@/lib/auth/session";
import { siteConfig } from "@/lib/config/site";

export const metadata = {
  title: {
    default: "Dashboard",
    template: "%s · Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminPanelLayout({ children }) {
  const session = await requireAdministrator();

  const siteName = siteConfig.name || "Website";

  return (
    <AdminShell
      user={{
        name: session.user.name || session.user.username || "Administrator",
        email:
          session.user.username &&
          session.user.username !== session.user.name
            ? session.user.username
            : "",
      }}
      siteName={siteName}
    >
      {children}
    </AdminShell>
  );
}
