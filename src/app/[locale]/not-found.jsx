import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <div className="container-page flex min-h-[70vh] flex-col justify-center py-24">
      <p aria-hidden="true" className="display-hero text-accent-text">
        404
      </p>
      <h1 className="display-md mt-6">{t("title")}</h1>
      <p className="mt-3 max-w-[50ch] text-muted">{t("description")}</p>
      <Link href="/" className="btn-ghost mt-10 self-start">
        <span aria-hidden="true">←</span> {t("back")}
      </Link>
    </div>
  );
}
