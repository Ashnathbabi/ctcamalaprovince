import { PageHeader } from "./PageHeader";
import styles from "./admin.module.css";

export function ModulePlaceholder({ title, description }) {
  return (
    <section>
      <PageHeader title={title} description={description} />
      <div className={styles.panel}>This module will be configured in a later phase.</div>
    </section>
  );
}
