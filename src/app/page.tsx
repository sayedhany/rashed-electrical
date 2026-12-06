"use client";

import { defaultLocale } from "@/lib/i18n";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Static-export friendly redirect to default locale (no middleware on GitHub Pages). */
export default function RootPage() {
  const router = useRouter();
  const href = `/${defaultLocale}/`;

  useEffect(() => {
    router.replace(href);
  }, [router, href]);

  return (
    <main className="grid min-h-svh place-items-center bg-navy text-white">
      <p>
        <Link className="underline" href={href}>
          Rashed Electrical &amp; Control Systems
        </Link>
      </p>
    </main>
  );
}
