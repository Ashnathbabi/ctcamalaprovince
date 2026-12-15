"use client";

import { useState } from "react";
import { saveContactAction, saveFooterAction, setEnquiryReadAction } from "@/app/admin/(panel)/cms-actions";
import { DeleteButton } from "./DeleteButton";
import { deleteEnquiryAction } from "@/app/admin/(panel)/cms-actions";
import { ImageField } from "./ImageField";
import styles from "./cms.module.css";

function lines(items, blank) {
  return items?.length ? items : [blank];
}

export function ContactEditor({ contact, footer, enquiries }) {
  const [form, setForm] = useState(contact);
  const [footerForm, setFooterForm] = useState(footer);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function set(patch) {
    setForm((current) => ({ ...current, ...patch }));
  }

  async function saveContact(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setError("");
    const result = await saveContactAction(form);
    setBusy(false);
    if (!result.ok) setError(result.message);
    else setNotice(result.message);
  }

  async function saveFooter(event) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    setError("");
    const result = await saveFooterAction(footerForm);
    setBusy(false);
    if (!result.ok) setError(result.message);
    else setNotice(result.message);
  }

  return (
    <div className={styles.formGrid}>
      {notice ? <div className={styles.notice}>{notice}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`}>{error}</div> : null}
      <form className={`${styles.panel} ${styles.formGrid}`} onSubmit={saveContact}>
        <h2>Contact details</h2>
        <label className={styles.field}>
          <span>Page title</span>
          <input value={form.pageTitle} onChange={(event) => set({ pageTitle: event.target.value })} />
        </label>
        <ImageField label="Banner image" value={form.bannerImage} onChange={(bannerImage) => set({ bannerImage })} />
        <label className={styles.field}>
          <span>Address heading</span>
          <input value={form.addressLabel} onChange={(event) => set({ addressLabel: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Provincial house address</span>
          <textarea value={form.address} onChange={(event) => set({ address: event.target.value })} />
        </label>
        <RepeatFields
          label="Phone numbers"
          items={lines(form.phones, { label: "Mobile", number: "" })}
          onChange={(phones) => set({ phones })}
          fields={[
            ["label", "Label"],
            ["number", "Number"],
          ]}
        />
        <RepeatFields
          label="Email addresses"
          items={lines(form.emails, { label: "Mail", address: "" })}
          onChange={(emails) => set({ emails })}
          fields={[
            ["label", "Label"],
            ["address", "Email"],
          ]}
        />
        <RepeatFields
          label="Office hours"
          items={lines(form.hours, { label: "", value: "" })}
          onChange={(hours) => set({ hours })}
          fields={[
            ["label", "Days"],
            ["value", "Hours"],
          ]}
        />
        <label className={styles.field}>
          <span>Contact info heading</span>
          <input value={form.contactLabel} onChange={(event) => set({ contactLabel: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Hours heading</span>
          <input value={form.hoursLabel} onChange={(event) => set({ hoursLabel: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Form introduction</span>
          <textarea value={form.formHeading} onChange={(event) => set({ formHeading: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Google Maps embed URL</span>
          <input value={form.mapEmbedUrl} onChange={(event) => set({ mapEmbedUrl: event.target.value })} />
        </label>
        <button className={styles.button} disabled={busy} type="submit">Publish contact details</button>
      </form>

      <form className={`${styles.panel} ${styles.formGrid}`} onSubmit={saveFooter}>
        <h2>Footer</h2>
        <label className={styles.field}>
          <span>About heading</span>
          <input value={footerForm.aboutTitle} onChange={(event) => setFooterForm({ ...footerForm, aboutTitle: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>About text</span>
          <textarea value={footerForm.aboutBody} onChange={(event) => setFooterForm({ ...footerForm, aboutBody: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Address</span>
          <textarea value={footerForm.address} onChange={(event) => setFooterForm({ ...footerForm, address: event.target.value })} />
        </label>
        <div className={styles.split}>
          <label className={styles.field}>
            <span>Phone</span>
            <input value={footerForm.phone} onChange={(event) => setFooterForm({ ...footerForm, phone: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Email</span>
            <input value={footerForm.email} onChange={(event) => setFooterForm({ ...footerForm, email: event.target.value })} />
          </label>
        </div>
        <div className={styles.split}>
          <label className={styles.field}>
            <span>Facebook</span>
            <input value={footerForm.facebookUrl} onChange={(event) => setFooterForm({ ...footerForm, facebookUrl: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>X</span>
            <input value={footerForm.twitterUrl} onChange={(event) => setFooterForm({ ...footerForm, twitterUrl: event.target.value })} />
          </label>
        </div>
        <div className={styles.split}>
          <label className={styles.field}>
            <span>YouTube</span>
            <input value={footerForm.youtubeUrl} onChange={(event) => setFooterForm({ ...footerForm, youtubeUrl: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Instagram</span>
            <input value={footerForm.instagramUrl} onChange={(event) => setFooterForm({ ...footerForm, instagramUrl: event.target.value })} />
          </label>
        </div>
        <label className={styles.field}>
          <span>Copyright line</span>
          <input value={footerForm.copyright} onChange={(event) => setFooterForm({ ...footerForm, copyright: event.target.value })} />
        </label>
        <RepeatFields
          label="Quick links"
          items={lines(footerForm.links, { label: "", href: "" })}
          onChange={(links) => setFooterForm({ ...footerForm, links })}
          fields={[
            ["label", "Label"],
            ["href", "URL"],
          ]}
        />
        <button className={styles.button} disabled={busy} type="submit">Publish footer</button>
      </form>

      <div className={styles.panel}>
        <h2>Enquiries</h2>
        <form className={styles.search} action="/admin/contact">
          <input name="q" defaultValue={enquiries.q || ""} placeholder="Search enquiries" />
          <select name="status" defaultValue={enquiries.status || ""}>
            <option value="">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
          <button className={styles.button} type="submit">Filter</button>
        </form>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>From</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {enquiries.items.length === 0 ? (
                <tr><td colSpan="5">No enquiries yet.</td></tr>
              ) : enquiries.items.map((item) => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.name}</strong>
                    <div>{item.email}</div>
                    <div>{item.phone}</div>
                  </td>
                  <td>{item.subject}</td>
                  <td>{item.message}</td>
                  <td>{item.isRead ? "Read" : "New"}</td>
                  <td className={styles.rowActions}>
                    <button className={styles.secondary} type="button" onClick={() => setEnquiryReadAction(item.id, !item.isRead)}>
                      {item.isRead ? "Mark unread" : "Mark read"}
                    </button>
                    <DeleteButton id={item.id} action={deleteEnquiryAction} message="Delete this enquiry?" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RepeatFields({ label, items, onChange, fields }) {
  return (
    <div className={styles.field}>
      <span>{label}</span>
      {items.map((item, index) => (
        <div className={styles.split} key={`${label}-${index}`}>
          {fields.map(([key, placeholder]) => (
            <input
              key={key}
              value={item[key] || ""}
              placeholder={placeholder}
              onChange={(event) => {
                const next = items.slice();
                next[index] = { ...item, [key]: event.target.value };
                onChange(next);
              }}
            />
          ))}
        </div>
      ))}
      <button className={styles.secondary} type="button" onClick={() => onChange([...items, {}])}>
        Add another
      </button>
    </div>
  );
}
