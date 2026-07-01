import Image from "next/image";
import { useTranslations } from "next-intl";
import { COMPANY } from "@/config/company";

export function Footer() {
  const f = useTranslations("footer");

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
        {/* Brand + company info */}
        <div>
          <Image
            src="/brand/mjylogo.png"
            alt="MJYSOLUTION"
            width={176}
            height={31}
            className="h-7 w-auto brightness-0 invert"
          />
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

        <div className="mt-12 flex flex-col items-center gap-1.5 border-t border-line pt-6 text-center text-xs text-white/45">
          <p>
            © {COMPANY.year} {COMPANY.legalName} {f("rights")}
          </p>
          <p className="tracking-wide">{f("built")}</p>
        </div>
      </div>
    </footer>
  );
}
