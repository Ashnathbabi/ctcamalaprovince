import Link from "next/link";
import { AdminIcon } from "@/components/admin/AdminIcon";
import { PageHeader } from "@/components/admin/PageHeader";
import styles from "@/components/admin/admin.module.css";
import { adminNavigation } from "@/lib/config/navigation";

const moduleItem = adminNavigation.find((item) => item.href === "/admin/settings");

export const metadata = {
  title: "General Settings",
};

export default function GeneralSettingsPage() {
  return (
    <section>
      <PageHeader title={moduleItem.label} description={moduleItem.description} />
      <div className={styles.settingsList}>
        <Link className={styles.moduleCard} href="/admin/settings/password">
          <span className={styles.moduleIcon} aria-hidden="true">
            <AdminIcon name="key" />
          </span>
          <span>
            <span className={styles.moduleTitle}>Change Password</span>
            <span className={styles.moduleDescription}>
              Update the password for your administrator account.
            </span>
          </span>
        </Link>
      </div>
      <div className={styles.panel}>This module will be configured in a later phase.</div>
    </section>
  );
}
