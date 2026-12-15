"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNavigation } from "@/lib/config/navigation";
import { siteConfig } from "@/lib/config/site";
import { AdminIcon } from "./AdminIcon";
import { LogoutButton } from "./LogoutButton";
import styles from "./admin.module.css";

const STORAGE_KEY = "admin-sidebar-collapsed";
const sidebarListeners = new Set();
let sidebarCollapsed = false;
let sidebarLoaded = false;
const siteName = siteConfig.name || "Website";

function readSidebarCollapsed() {
  if (!sidebarLoaded) {
    sidebarCollapsed = window.localStorage.getItem(STORAGE_KEY) === "true";
    sidebarLoaded = true;
  }

  return sidebarCollapsed;
}

function setSidebarCollapsed(next) {
  sidebarCollapsed = next;
  sidebarLoaded = true;
  window.localStorage.setItem(STORAGE_KEY, String(next));
  sidebarListeners.forEach((listener) => listener());
}

function subscribeSidebar(listener) {
  sidebarListeners.add(listener);
  return () => sidebarListeners.delete(listener);
}

function isCurrent(pathname, item) {
  if (item.exact) {
    return pathname === item.href;
  }

  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() || "");
  return letters.join("") || "A";
}

export function AdminShell({ user, children }) {
  const pathname = usePathname();
  const collapsed = useSyncExternalStore(subscribeSidebar, readSidebarCollapsed, () => false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const menuRef = useRef(null);

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    function onPointerDown(event) {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!mobileOpen) {
      return undefined;
    }

    function onKeyDown(event) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function toggleCollapsed() {
    setSidebarCollapsed(!readSidebarCollapsed());
  }

  function closeMobileMenu() {
    setMobileOpen(false);
  }

  const shellClass = [
    styles.shell,
    collapsed ? styles.collapsed : "",
    mobileOpen ? styles.mobileOpen : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClass}>
      <button
        className={styles.backdrop}
        type="button"
        aria-label="Close menu"
        onClick={() => setMobileOpen(false)}
      />
      <aside className={styles.sidebar} aria-label="Admin">
        <Link className={styles.brand} href="/admin">
          <span className={styles.mark}>{siteName.slice(0, 1).toUpperCase()}</span>
          <span className={styles.brandText}>{siteName}</span>
        </Link>
        <nav className={styles.nav} aria-label="Admin sections">
          {adminNavigation.map((item) => {
            const active = isCurrent(pathname, item);

            return (
                <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink}${active ? ` ${styles.active}` : ""}`}
                aria-current={active ? "page" : undefined}
                aria-label={item.label}
                title={item.label}
                onClick={closeMobileMenu}
              >
                <AdminIcon name={item.icon} />
                <span className={styles.navLabel}>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className={styles.footer}>
          <LogoutButton />
        </div>
      </aside>
      <div className={styles.workspace}>
        <header className={styles.header}>
          <button
            className={`${styles.iconButton} ${styles.menuButton}`}
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <AdminIcon name="menu" />
          </button>
          <button
            className={`${styles.iconButton} ${styles.collapseButton}`}
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggleCollapsed}
          >
            <AdminIcon name="menu" />
          </button>
          <div className={styles.spacer} />
          <div className={styles.profileMenu} ref={menuRef}>
            <button
              className={styles.profile}
              type="button"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Account menu"
              onClick={() => setMenuOpen((current) => !current)}
            >
              <span className={styles.avatar} aria-hidden="true">
                {initials(user.name)}
              </span>
              <span className={styles.profileText}>
                <span className={styles.profileName}>{user.name}</span>
                {user.email ? <span className={styles.profileEmail}>{user.email}</span> : null}
              </span>
            </button>
            {menuOpen ? (
              <div className={styles.menu} role="menu">
                <Link
                  className={styles.menuLink}
                  href="/admin/settings/password"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Change Password
                </Link>
                <div className={styles.nav_subbbb} role="menuitem">
                  <LogoutButton />
                </div>
              </div>
              
            ) : null}
          </div>
        </header>
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}
