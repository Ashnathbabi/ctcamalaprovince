import Link from "next/link";
import styles from "./cms.module.css";

export function Pager({ page, pages, makeHref }) {
  if (pages <= 1) return null;
  return (
    <nav className={styles.pager} aria-label="Pagination">
      {page > 1 ? <Link className={styles.secondary} href={makeHref(page - 1)}>Previous</Link> : null}
      <span>Page {page} of {pages}</span>
      {page < pages ? <Link className={styles.secondary} href={makeHref(page + 1)}>Next</Link> : null}
    </nav>
  );
}

export function queryHref(pathname, params, page) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value) search.set(key, value);
  });
  search.set("page", String(page));
  return `${pathname}?${search.toString()}`;
}
