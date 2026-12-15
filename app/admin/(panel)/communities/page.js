import Link from "next/link";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/cms/DeleteButton";
import { PageBannerForm } from "@/components/admin/cms/PageBannerForm";
import { Pager, queryHref } from "@/components/admin/cms/Pager";
import styles from "@/components/admin/cms/cms.module.css";
import { deleteCommunityAction } from "../cms-actions";
import { getPage } from "@/lib/cms/pages";
import { searchCommunities } from "@/lib/cms/records";

export const metadata = { title: "Communities" };
export const dynamic = "force-dynamic";

export default async function CommunitiesAdminPage({ searchParams }) {
  const query = await searchParams;
  const [page, data] = await Promise.all([
    getPage("communities", "draft"),
    searchCommunities(query),
  ]);

  return (
    <section>
      <PageHeader title="Communities" description="Manage community names, images, addresses, and visibility." />
      <PageBannerForm slug="communities" page={page} />
      <form className={styles.search} action="/admin/communities">
        <input name="q" defaultValue={data.q} placeholder="Search communities" />
        <select name="status" defaultValue={data.status}>
          <option value="">Any status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button className={styles.button} type="submit">Filter</button>
        <Link className={styles.button} href="/admin/communities/new">Add community</Link>
      </form>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Date</th>
              <th>Order</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data.items.length === 0 ? (
              <tr><td colSpan="6">No communities match this filter.</td></tr>
            ) : data.items.map((item) => (
              <tr key={item.id}>
                <td>{item.imageUrl ? <img className={styles.thumb} src={item.imageUrl} alt="" /> : null}</td>
                <td>{item.name}</td>
                <td>{item.establishedOn}</td>
                <td>{item.sortOrder}</td>
                <td>{item.isActive ? "Active" : "Inactive"}</td>
                <td className={styles.rowActions}>
                  <Link className={styles.secondary} href={`/admin/communities/${item.id}`}>Edit</Link>
                  <DeleteButton id={item.id} action={deleteCommunityAction} message={`Delete ${item.name}?`} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pager
        page={data.page}
        pages={data.pages}
        makeHref={(pageNumber) => queryHref("/admin/communities", { q: data.q, status: data.status }, pageNumber)}
      />
    </section>
  );
}
