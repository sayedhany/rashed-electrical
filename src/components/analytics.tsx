"use client";

import {
  analyticsEnabled,
  analyticsSection,
  ensurePageView,
  getAnalyticsSnapshot,
  getCurrentAnalyticsPage,
  getServerAnalyticsSnapshot,
  isAnalyticsActive,
  isConsentStorageKey,
  openAnalyticsSettings,
  rememberLanding,
  safePanel,
  setAnalyticsConsent,
  slugify,
  stripBasePath,
  subscribeAnalytics,
  syncAnalyticsConsent,
  trackEvent,
  type AnalyticsParams,
} from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useSyncExternalStore } from "react";

const copy = {
  en: {
    title: "Analytics cookies",
    body: "We use Google Analytics cookies to help us understand visits and improve this website. Your quote form details are excluded.",
    accept: "Enable analytics",
    reject: "Disable analytics",
    enabled: "Analytics is currently enabled.",
    disabled: "Analytics is currently disabled.",
    privacy: "Privacy policy",
    settings: "Analytics settings",
  },
  ar: {
    title: "ملفات تعريف الارتباط التحليلية",
    body: "نستخدم ملفات تعريف الارتباط الخاصة بـ Google Analytics لمساعدتنا على فهم الزيارات وتحسين الموقع. لا تشمل التحليلات بيانات نموذج المقايسة.",
    accept: "تفعيل التحليلات",
    reject: "تعطيل التحليلات",
    enabled: "التحليلات مفعّلة حالياً.",
    disabled: "التحليلات معطّلة حالياً.",
    privacy: "سياسة الخصوصية",
    settings: "إعدادات التحليلات",
  },
} as const;

const CLICKABLE =
  'a[href], button, summary, [role="button"], [role="tab"], [role="link"], input, select, textarea';

function handleClick(event: MouseEvent) {
  if (!isAnalyticsActive()) return;
  if (event.type === "auxclick" && event.button !== 1) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("[data-analytics-ignore]")) return;

  const element = target.closest<HTMLElement>(CLICKABLE);
  if (!element) return;
  if (
    element.matches(":disabled") ||
    element.getAttribute("aria-disabled") === "true"
  ) {
    return;
  }

  const section = analyticsSection(element);
  const tag = element.tagName.toLowerCase();
  const explicit = element.getAttribute("data-track");
  const params: AnalyticsParams = {
    section_name: section,
    element_type: tag,
  };
  let action = "";
  let specific: string | undefined;
  const specificParams: AnalyticsParams = {};

  const panelElement = element.closest("[data-panel]");
  const directPanel = safePanel(panelElement?.getAttribute("data-panel"));
  if (directPanel) params.panel_type = directPanel;

  if (element instanceof HTMLAnchorElement) {
    let url: URL | null = null;
    try {
      url = new URL(element.href, window.location.href);
    } catch {
      url = null;
    }
    if (url) {
      const host = url.hostname.toLowerCase();
      if (
        host === "wa.me" ||
        host === "whatsapp.com" ||
        host.endsWith(".whatsapp.com") ||
        url.protocol === "whatsapp:"
      ) {
        action = "whatsapp";
        specific = "whatsapp_click";
      } else if (url.protocol === "tel:") {
        action = "phone";
        specific = "phone_click";
      } else if (url.protocol === "mailto:") {
        action = "email";
        specific = "email_click";
      } else if (url.protocol === "http:" || url.protocol === "https:") {
        if (url.origin === window.location.origin) {
          const path = stripBasePath(url.pathname);
          const parts = path.split("/").filter(Boolean);
          if (parts[0] === "ar" || parts[0] === "en") parts.shift();
          const hash = url.hash.slice(1);
          const safeHash = /^[a-zA-Z0-9_-]+$/.test(hash) ? hash : "";
          const samePage =
            url.pathname === window.location.pathname && Boolean(safeHash);

          params.link_path = path;
          if (safeHash) params.link_path = `${path}#${safeHash}`;

          const panel = safePanel(url.searchParams.get("panel"));
          if (panel) params.panel_type = panel;

          if (element.hasAttribute("download") || /\.pdf$/i.test(path)) {
            const file = path.split("/").pop() || "file";
            action = `download_${slugify(file.replace(/\.pdf$/i, ""))}`;
            specific = "file_download";
            specificParams.file_name = file;
            specificParams.file_extension = file.split(".").pop() || "";
          } else if (element.hasAttribute("hreflang")) {
            const next = element.getAttribute("hreflang");
            action = `language_${next === "ar" ? "ar" : "en"}`;
            specific = "language_change";
            specificParams.target_language = next === "ar" ? "ar" : "en";
          } else if (parts[0] === "quote" || safeHash === "quote") {
            action = "quote";
            specific = "quote_cta_click";
          } else {
            action = samePage
              ? slugify(safeHash)
              : slugify(parts.join("_")) || "home";
            if (parts[0] === "products" && parts[1]) {
              action = `product_${slugify(parts[1])}`;
              specific = "select_item";
              params.product_id = parts[1];
              specificParams.product_id = parts[1];
              specificParams.items = [
                { item_id: parts[1], item_name: parts[1] },
              ];
            }
          }
        } else {
          action = `external_${slugify(host.replace(/^www\./, ""))}`;
          params.link_domain = host;
          specific = "outbound_click";
        }
      }
    }
  } else if (tag === "summary") {
    const details = element.closest("details");
    const container = details?.closest("section") ?? document;
    const index = details
      ? Array.from(container.querySelectorAll("details")).indexOf(details)
      : -1;
    action = `details_${index + 1}`;
    params.content_id = `${section}_${index + 1}`;
  } else if (
    element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement
  ) {
    const field = element.getAttribute("data-analytics-field");
    if (element instanceof HTMLInputElement && element.type === "submit") {
      action = "submit";
    } else {
      action = field ? `field_${slugify(field)}` : "field";
    }
  }

  if (!action) {
    const scope =
      element.closest(
        "[data-analytics-section], section, header, footer, [role='dialog']",
      ) ?? document;
    const buttons = Array.from(
      scope.querySelectorAll('button, [role="button"], [role="tab"]'),
    );
    action = `button_${buttons.indexOf(element) + 1}`;
  }

  const elementId = explicit || `${section}_${action}`;
  params.element_id = elementId;
  params.transport_type = "beacon";

  trackEvent("ui_click", params);

  const custom = element.getAttribute("data-track-event");
  if (custom) specific = custom;
  if (specific) {
    trackEvent(specific, { ...params, ...specificParams });
  }
}

function AnalyticsTracker({ notFound }: { notFound: boolean }) {
  const pathname = usePathname();
  const search = useSearchParams()?.toString() ?? "";
  const { consent } = useSyncExternalStore(
    subscribeAnalytics,
    getAnalyticsSnapshot,
    getServerAnalyticsSnapshot,
  );

  useEffect(() => {
    rememberLanding(notFound);
    const onStorage = (event: StorageEvent) => {
      if (isConsentStorageKey(event.key)) syncAnalyticsConsent();
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [notFound]);

  useEffect(() => {
    if (consent !== "granted") return;

    const onToggle = (event: Event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement)) return;
      if (details.closest("[data-analytics-ignore]")) return;
      const section = analyticsSection(details);
      const container = details.closest("section") ?? document;
      const index = Array.from(container.querySelectorAll("details")).indexOf(
        details,
      );
      trackEvent(section.includes("faq") ? "faq_toggle" : "details_toggle", {
        section_name: section,
        content_id: `${section}_${index + 1}`,
        interaction_state: details.open ? "open" : "closed",
      });
    };

    const onMedia = (event: Event) => {
      const media = event.target;
      if (!(media instanceof HTMLVideoElement)) return;
      trackEvent(event.type === "ended" ? "video_complete" : "video_start", {
        section_name: analyticsSection(media),
      });
    };

    document.addEventListener("click", handleClick, true);
    document.addEventListener("auxclick", handleClick, true);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("play", onMedia, true);
    document.addEventListener("ended", onMedia, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      document.removeEventListener("auxclick", handleClick, true);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("play", onMedia, true);
      document.removeEventListener("ended", onMedia, true);
    };
  }, [consent]);

  useEffect(() => {
    rememberLanding(notFound);
    if (consent !== "granted") return;

    let frame = 0;
    let observer: IntersectionObserver | null = null;
    let mutations: MutationObserver | null = null;
    const timers = new Map<Element, number>();
    const observed = new Set<Element>();

    const checkScroll = () => {
      frame = 0;
      if (!isAnalyticsActive()) return;
      ensurePageView(notFound);
      const page = getCurrentAnalyticsPage();
      if (!page) return;
      const height = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      if (height <= 0) return;
      const visible = window.scrollY + window.innerHeight;
      const percent = visible >= height - 2 ? 100 : (visible / height) * 100;
      for (const milestone of [25, 50, 75, 100]) {
        if (percent >= milestone && !page.scroll.has(milestone)) {
          page.scroll.add(milestone);
          trackEvent("scroll_depth", { percent_scrolled: milestone });
        }
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(checkScroll);
    };

    const start = window.setTimeout(() => {
      ensurePageView(notFound);
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });

      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const element = entry.target;
              if (entry.isIntersecting) {
                if (timers.has(element)) continue;
                const timer = window.setTimeout(() => {
                  timers.delete(element);
                  if (!isAnalyticsActive() || !element.isConnected) return;
                  ensurePageView(notFound);
                  const page = getCurrentAnalyticsPage();
                  if (!page) return;
                  const section = analyticsSection(element);
                  if (!page.sections.has(section)) {
                    page.sections.add(section);
                    trackEvent("section_view", { section_name: section });
                  }
                  observer?.unobserve(element);
                }, 500);
                timers.set(element, timer);
              } else {
                const timer = timers.get(element);
                if (timer) window.clearTimeout(timer);
                timers.delete(element);
              }
            }
          },
          { threshold: 0 },
        );

        const observeSections = () => {
          document
            .querySelectorAll(
              "main section, main [data-analytics-section], body > footer, main ~ footer",
            )
            .forEach((element) => {
              if (observed.has(element)) return;
              observed.add(element);
              observer?.observe(element);
            });
        };
        observeSections();
        mutations = new MutationObserver((records) => {
          if (
            records.some((record) =>
              Array.from(record.addedNodes).some(
                (node) =>
                  node instanceof Element &&
                  (node.matches("section, footer, [data-analytics-section]") ||
                    Boolean(node.querySelector("section"))),
              ),
            )
          ) {
            observeSections();
          }
        });
        mutations.observe(document.body, { childList: true, subtree: true });
      }
    }, 100);

    const initialScroll = window.setTimeout(checkScroll, 1000);

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(initialScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer?.disconnect();
      mutations?.disconnect();
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [pathname, search, consent, notFound]);

  return null;
}

function ConsentBanner({ locale }: { locale: Locale }) {
  const { consent, settingsOpen } = useSyncExternalStore(
    subscribeAnalytics,
    getAnalyticsSnapshot,
    getServerAnalyticsSnapshot,
  );
  const mounted = useSyncExternalStore(
    subscribeAnalytics,
    () => true,
    () => false,
  );
  const visible = mounted && settingsOpen;
  const ref = useRef<HTMLDivElement>(null);
  const t = copy[locale];

  useEffect(() => {
    if (!visible || !ref.current) return;
    const element = ref.current;
    const update = () => {
      document.documentElement.style.setProperty(
        "--analytics-banner-height",
        `${element.getBoundingClientRect().height}px`,
      );
    };
    document.body.classList.add("analytics-banner-open");
    update();
    const observer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    observer?.observe(element);
    return () => {
      observer?.disconnect();
      document.body.classList.remove("analytics-banner-open");
      document.documentElement.style.removeProperty(
        "--analytics-banner-height",
      );
    };
  }, [visible]);

  useEffect(() => {
    if (!settingsOpen) return;
    const previous =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    ref.current?.focus();
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [settingsOpen]);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      role="region"
      aria-label={t.title}
      tabIndex={-1}
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      data-analytics-ignore
      className="fixed inset-x-0 bottom-0 z-[80] max-h-[70svh] overflow-y-auto border-t-2 border-orange bg-navy text-white shadow-lg outline-none print:hidden"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="max-w-3xl text-sm leading-relaxed">
          <p className="font-display font-semibold">{t.title}</p>
          <p className="mt-1 text-white/85">
            {consent === "denied" ? t.disabled : t.enabled} {t.body}{" "}
            <Link
              href={`/${locale}/privacy/`}
              className="font-semibold text-white underline underline-offset-4"
            >
              {t.privacy}
            </Link>
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setAnalyticsConsent("denied")}
            className="btn btn-ghost !min-h-11 !px-3 text-sm"
          >
            {t.reject}
          </button>
          <button
            type="button"
            onClick={() => setAnalyticsConsent("granted")}
            className="btn btn-ghost !min-h-11 !px-3 text-sm"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Analytics({
  locale,
  notFound = false,
}: {
  locale: Locale;
  notFound?: boolean;
}) {
  if (!analyticsEnabled) return null;
  return (
    <>
      <Suspense fallback={null}>
        <AnalyticsTracker notFound={notFound} />
      </Suspense>
      <ConsentBanner locale={locale} />
    </>
  );
}

export function AnalyticsSettings({
  locale,
  className = "",
}: {
  locale: Locale;
  className?: string;
}) {
  if (!analyticsEnabled) return null;
  return (
    <button
      type="button"
      data-analytics-ignore
      onClick={openAnalyticsSettings}
      className={`cursor-pointer text-start underline underline-offset-4 hover:text-orange ${className}`}
    >
      {copy[locale].settings}
    </button>
  );
}
