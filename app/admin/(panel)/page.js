import Link from "next/link";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { PageHeader } from "@/components/admin/PageHeader";
import styles from "@/components/admin/admin.module.css";
import { requireAdministrator } from "@/lib/auth/session";
import { adminNavigation } from "@/lib/config/navigation";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const session = await requireAdministrator();
  const modules = adminNavigation.filter((item) => !item.exact);

  return (
    <section>
      <PageHeader
        title="Dashboard"
        description={`Signed in as ${session.user.name || "Administrator"}.`}
      />
      <div className="row g-3">
        {modules.map((item) => (
          <div className="col-12 col-md-6 col-xl-4" key={item.href}>
            <Link className={styles.moduleCard} href={item.href}>
              <span className={styles.moduleIcon} aria-hidden="true">
                <AdminIcon name={item.icon} />
              </span>
              <span>
                <span className={styles.moduleTitle}>{item.label}</span>
                <span className={styles.moduleDescription}>{item.description}</span>
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
