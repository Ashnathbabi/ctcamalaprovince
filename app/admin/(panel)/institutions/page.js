import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { CategoryCreator } from "@/components/admin/cms/CategoryCreator";
import { DeleteButton } from "@/components/admin/cms/DeleteButton";
import { PageBannerForm } from "@/components/admin/cms/PageBannerForm";
import { Pager, queryHref } from "@/components/admin/cms/Pager";
import styles from "@/components/admin/cms/cms.module.css";
import { deleteInstitutionAction, deleteInstitutionCategoryAction } from "../cms-actions";
import { getPage } from "@/lib/cms/pages";
import { searchInstitutions } from "@/lib/cms/records";

export const metadata = { title: "Institutions" };
export const dynamic = "force-dynamic";

export default async function InstitutionsAdminPage({ searchParams }) {
  const query = await searchParams;
  const [page, data] = await Promise.all([
    getPage("institutions", "draft"),
    searchInstitutions(query),
  ]);
  const filters = { q: data.q, status: data.status, category: data.category };

  return (
    <section>
      <PageHeader title="Institutions" description="Add, edit, and organize institutions shown on the public page." />
      <PageBannerForm slug="institutions" page={page} />
      <div className={styles.panel}>
        <CategoryCreator />
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr><th>Category</th><th>Status</th><th></th></tr>
            </thead>
            <tbody>
              {data.categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.name}</td>
                  <td>{category.isActive ? "Active" : "Hidden"}</td>
                  <td>
                    <DeleteButton
                      id={category.id}
                      action={deleteInstitutionCategoryAction}
                      label="Delete category"
                      message="Delete this empty category?"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <form className={styles.search} action="/admin/institutions">
        <input name="q" defaultValue={data.q} placeholder="Search institutions" />
        <select name="category" defaultValue={data.category}>
          <option value="">All categories</option>
          {data.categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
        <select name="status" defaultValue={data.status}>
          <option value="">Any status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button className={styles.button} type="submit">Filter</button>
        <Link className={styles.button} href="/admin/institutions/new">Add institution</Link>
      </form>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Order</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.items.length === 0 ? (
              <tr><td colSpan="6">No institutions match this filter.</td></tr>
            ) : data.items.map((item) => (
              <tr key={item.id}>
                <td>{item.imageUrl ? <img className={styles.thumb} src={item.imageUrl} alt="" /> : null}</td>
                <td>{item.name}</td>
                <td>{item.categoryName}</td>
                <td>{item.sortOrder}</td>
                <td>{item.isActive ? "Active" : "Inactive"}</td>
                <td className={styles.rowActions}>
                  <Link className={styles.secondary} href={`/admin/institutions/${item.id}`}>Edit</Link>
                  <DeleteButton id={item.id} action={deleteInstitutionAction} message={`Delete ${item.name}?`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager page={data.page} pages={data.pages} makeHref={(pageNumber) => queryHref("/admin/institutions", filters, pageNumber)} />
    </section>
  );
}
