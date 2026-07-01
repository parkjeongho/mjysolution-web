"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV } from "@/config/nav";
import { clsx } from "@/lib/clsx";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setOpenKey(null);
    setMobileOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
    <header
      className={clsx(
        "sticky top-0 z-50 border-b transition-all duration-300",
        openKey
          ? "border-paper-200 bg-white/95 backdrop-blur-md"
          : scrolled
            ? "border-paper-200/60 bg-white/70 shadow-sm backdrop-blur-md backdrop-saturate-150"
            : "border-transparent bg-white",
      )}
      onMouseLeave={() => setOpenKey(null)}
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[72px]">
        <Link href="/" className="flex items-center" aria-label="MJYSOLUTION home">
          <Image
            src="/brand/mjylogo.png"
            alt="MJYSOLUTION"
            width={176}
            height={31}
            priority
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((menu) => (
            <div
              key={menu.key}
              onMouseEnter={() => setOpenKey(menu.key)}
              className="relative"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenKey((k) => (k === menu.key ? null : menu.key))
                }
                className={clsx(
                  "px-4 py-2 text-[15px] font-medium transition-colors",
                  openKey === menu.key
                    ? "text-gold-deep"
                    : "text-ink/80 hover:text-ink",
                )}
                aria-expanded={openKey === menu.key}
              >
                {t(menu.labelKey)}
              </button>

              {/* Dropdown anchored directly under this menu */}
              <div
                className={clsx(
                  "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3",
                  openKey === menu.key ? "block" : "hidden",
                )}
              >
                <div className="flex gap-9 rounded-2xl border border-paper-200 bg-white px-7 py-6 shadow-card">
                  {menu.groups.map((group) => (
                    <div key={group.titleKey} className="min-w-[9rem]">
                      {group.href ? (
                        <Link
                          href={group.href}
                          className="whitespace-nowrap text-sm font-semibold text-ink hover:text-gold-deep"
                        >
                          {t(group.titleKey)}
                        </Link>
                      ) : (
                        <p className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-gold-deep">
                          {t(group.titleKey)}
                        </p>
                      )}
                      {group.links && (
                        <ul className="mt-3 space-y-2">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="whitespace-nowrap text-[15px] text-ink/70 transition-colors hover:text-ink"
                              >
                                {t(link.labelKey)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>
          <Link
            href="/company/contact"
            className="ml-1 hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700 lg:inline-block"
          >
            {t("contactCta")}
          </Link>
          {/* Mobile toggles */}
          <div className="lg:hidden">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink lg:hidden"
          >
            <Burger open={mobileOpen} />
          </button>
        </div>
      </div>

    </header>
    {/* Mobile drawer — rendered OUTSIDE <header> so the header's
        backdrop-filter (added on scroll) doesn't become this fixed
        element's containing block and collapse it. */}
    {mobileOpen && (
      <div className="fixed inset-0 top-16 z-50 overflow-y-auto bg-white lg:hidden">
        <nav className="px-5 py-4">
          {NAV.map((menu) => (
            <MobileGroup key={menu.key} menu={menu} t={t} />
          ))}
          <Link
            href="/company/contact"
            className="mt-4 block rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white"
          >
            {t("contactCta")}
          </Link>
        </nav>
      </div>
    )}
    </>
  );
}

function MobileGroup({
  menu,
  t,
}: {
  menu: (typeof NAV)[number];
  t: ReturnType<typeof useTranslations>;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-paper-200">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left text-base font-semibold text-ink"
        aria-expanded={open}
      >
        {t(menu.labelKey)}
        <Chevron open={open} />
      </button>
      {open && (
        <div className="space-y-5 pb-5">
          {menu.groups.map((group) => (
            <div key={group.titleKey}>
              {group.href ? (
                <Link
                  href={group.href}
                  className="text-xs font-semibold uppercase tracking-wider text-gold-deep"
                >
                  {t(group.titleKey)}
                </Link>
              ) : (
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-deep">
                  {t(group.titleKey)}
                </p>
              )}
              {group.links && (
                <ul className="mt-2 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block py-1.5 text-[15px] text-ink/75"
                      >
                        {t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Burger({ open }: { open: boolean }) {
  return (
    <div className="relative h-4 w-6">
      <span
        className={clsx(
          "absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform",
          open && "translate-y-[7px] rotate-45",
        )}
      />
      <span
        className={clsx(
          "absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity",
          open && "opacity-0",
        )}
      />
      <span
        className={clsx(
          "absolute left-0 top-[14px] h-0.5 w-6 bg-current transition-transform",
          open && "-translate-y-[7px] -rotate-45",
        )}
      />
    </div>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className={clsx("transition-transform", open && "rotate-180")}
      aria-hidden
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
