import { getTranslations } from "next-intl/server";
import { Container } from "@/components/Container";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="bg-white py-32">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="text-5xl font-bold text-gold-deep">404</p>
          <h1 className="mt-4 text-2xl font-bold text-ink">{t("title")}</h1>
          <p className="mt-3 text-ink/70">{t("body")}</p>
          <Link
            href="/"
            className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-ink-700"
          >
            {t("home")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
