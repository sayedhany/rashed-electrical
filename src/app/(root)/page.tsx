import { defaultLocale } from "@/lib/i18n";
import { getSiteUrl } from "@/lib/site";
import type { Metadata } from "next";
import Link from "next/link";

export function generateMetadata(): Metadata {
  const site = getSiteUrl();
  const arUrl = `${site}/ar/`;
  const enUrl = `${site}/en/`;

  return {
    title: "SH Electrical & Control Systems | SH للأنظمة الكهربائية والتحكم",
    description:
      "Electrical panels, distribution boards, ATS, VFD, PLC, BMS, fire panels, and industrial steam irons & boilers in Greater Cairo, Egypt.",
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: arUrl,
      languages: {
        ar: arUrl,
        en: enUrl,
        "x-default": arUrl,
      },
    },
  };
}

export default function RootPage() {
  const defaultHref = `/${defaultLocale}/`;

  return (
    <main className="grid min-h-svh place-items-center bg-navy px-4 text-white">
      <meta httpEquiv="refresh" content={`0;url=${defaultHref}`} />
      <div className="max-w-md border border-white/15 bg-white/[0.04] p-8 text-center">
        <p className="text-xs font-semibold tracking-[0.14em] text-orange uppercase">
          SH Electrical &amp; Control Systems
        </p>
        <h1 className="font-display mt-3 text-2xl font-bold">
          SH للأنظمة الكهربائية والتحكم
        </h1>
        <p className="mt-3 text-sm text-white/75">
          جارٍ التوجيه إلى النسخة العربية… / Redirecting to Arabic homepage…
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/ar/" className="btn btn-primary">
            العربية (/ar/)
          </Link>
          <Link href="/en/" className="btn btn-ghost">
            English (/en/)
          </Link>
        </div>
      </div>
    </main>
  );
}
