import styles from "./admin.module.css";

export function PageHeader({ title, description }) {
  return (
    <header className={styles.pageHeader}>
      <h1>{title}</h1>
      {description ? <p>{description}</p> : null}
    </header>
  );
}
