import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV } from "@/config/nav";
import { COMPANY } from "@/config/company";

export function Footer() {
  const t = useTranslations("nav");
  const f = useTranslations("footer");

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + company info */}
          <div>
            <Image
              src="/brand/mjylogo.png"
              alt="MJYSOLUTION"
              width={176}
              height={31}
              className="h-7 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-invert">
              {f("tagline")}
            </p>
            <dl className="mt-6 space-y-2 text-sm text-muted-invert">
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 text-white/50">{f("company")}</dt>
                <dd>{COMPANY.legalName}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 text-white/50">{f("address")}</dt>
                <dd>{f("addressValue")}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-16 shrink-0 text-white/50">{f("tel")}</dt>
                <dd>
                  <a href={`tel:${COMPANY.telHref}`} className="hover:text-white">
                    {COMPANY.tel}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Sitemap */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {NAV.map((menu) => (
              <div key={menu.key}>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {t(menu.labelKey)}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {menu.groups.flatMap((group) =>
                    group.links
                      ? group.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="text-sm text-white/65 transition-colors hover:text-white"
                            >
                              {t(link.labelKey)}
                            </Link>
                          </li>
                        ))
                      : group.href
                        ? [
                            <li key={group.href}>
                              <Link
                                href={group.href}
                                className="text-sm text-white/65 transition-colors hover:text-white"
                              >
                                {t(group.titleKey)}
                              </Link>
                            </li>,
                          ]
                        : [],
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COMPANY.year} {COMPANY.legalName}. {f("rights")}
          </p>
          <p className="tracking-wide">{f("built")}</p>
        </div>
      </div>
    </footer>
  );
}
