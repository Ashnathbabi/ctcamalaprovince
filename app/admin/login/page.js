
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { InstitutionLogo } from "@/components/brand/InstitutionLogo";
import { LoginForm } from "@/components/auth/LoginForm";
import { siteConfig } from "@/lib/config/site";
import { ADMIN_ROLE } from "@/lib/auth/roles";
import { safeAdminPath } from "@/lib/auth/paths";
import styles from "./login.module.css";

export const metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const session = await auth();

  if (session?.user?.role === ADMIN_ROLE) {
    redirect("/admin");
  }

  const callbackUrl = safeAdminPath(
    typeof params?.callbackUrl === "string"
      ? params.callbackUrl
      : "/admin"
  );

  const institutionName = siteConfig.name || "Your Institution";

  return (
    <main className={styles.page}>
      {/* Purple Header */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <InstitutionLogo className={styles.logo} labelled />

          <h1>Hello 👋 Welcome!</h1>
          <p>{institutionName}</p>
        </div>
      </section>

      {/* Login Area */}
      <section className={styles.loginArea}>
        <div className={styles.loginCard}>
          <h2>Admin Login</h2>
          <p className={styles.subtitle}>
            Please login to admin dashboard
          </p>

          <div className={styles.formWrapper}>
            <LoginForm callbackUrl={callbackUrl} />
          </div>
        </div>
       
      </section>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} {institutionName}. All rights reserved.
      </footer>
    </main>
  );
}
