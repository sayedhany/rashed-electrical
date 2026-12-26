type ParamValue = string | number | boolean | Record<string, string>[];
export type AnalyticsParams = Record<string, ParamValue | undefined>;
export type AnalyticsConsent = "unknown" | "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Public GA4 measurement ID. An environment variable can override it at build time.
const rawId = process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-5X87FQNNK8";
export const GA_ID = /^G-[A-Z0-9]+$/i.test(rawId) ? rawId : "";
export const analyticsEnabled = GA_ID.length > 0;

const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");
const CONSENT_KEY = "sh-analytics-consent-v1";
const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;
const PANELS = new Set([
  "distribution",
  "motor-pump",
  "ats",
  "vfd",
  "plc",
  "bms",
  "fire",
  "pfc",
]);
const SERVICES = new Set([
  "distribution",
  "ats",
  "vfd",
  "motor-panels",
  "plc",
  "bms",
  "fire",
  "pfc",
]);
const CAMPAIGNS: Record<string, string> = {
  utm_source: "campaign_source",
  utm_medium: "campaign_medium",
  utm_campaign: "campaign_name",
  utm_term: "campaign_term",
  utm_content: "campaign_content",
  utm_id: "campaign_id",
};

type PageState = {
  key: string;
  location: string;
  path: string;
  referrer: string;
  type: string;
  locale: string;
  context?: AnalyticsParams;
  scroll: Set<number>;
  sections: Set<string>;
};

let consent: AnalyticsConsent | null = null;
let settingsOpen = false;
let initialized = false;
let currentPage: PageState | null = null;
let notFoundPage = false;
let landing: { location: string; referrer: string } | null = null;
const listeners = new Set<() => void>();

export function stripBasePath(path: string): string {
  if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
    return path.slice(BASE_PATH.length) || "/";
  }
  return path;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 100);
}

function safeCampaignValue(value: string): boolean {
  return (
    value.length > 0 &&
    value.length <= 100 &&
    /^[a-zA-Z0-9\u0600-\u06FF ._+\-]+$/.test(value) &&
    !/\d[\d\s-]{7,}\d/.test(value)
  );
}

/** Keep campaign attribution and public product selections; drop free-text query data. */
export function sanitizeUrl(raw: string): string {
  if (!raw) return "";
  try {
    const url = new URL(raw, window.location.origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    if (url.origin !== window.location.origin) {
      return `${url.origin}/`;
    }
    const clean = new URLSearchParams();
    url.searchParams.forEach((value, key) => {
      if (clean.has(key)) return;
      if (Object.prototype.hasOwnProperty.call(CAMPAIGNS, key)) {
        if (safeCampaignValue(value)) clean.set(key, value);
      } else if (key === "panel" && PANELS.has(value)) {
        clean.set(key, value);
      } else if (
        key === "tier" &&
        ["both", "tier1", "tier2"].includes(value)
      ) {
        clean.set(key, value);
      } else if (
        ["gclid", "gbraid", "wbraid"].includes(key) &&
        /^[a-zA-Z0-9_-]{1,200}$/.test(value)
      ) {
        clean.set(key, value);
      }
    });
    const query = clean.toString();
    return `${url.origin}${url.pathname}${query ? `?${query}` : ""}`;
  } catch {
    return "";
  }
}

function readConsent(): AnalyticsConsent {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return "unknown";
    const saved = JSON.parse(raw) as { value?: string; at?: number };
    if (
      (saved.value === "granted" || saved.value === "denied") &&
      typeof saved.at === "number" &&
      Date.now() - saved.at < CONSENT_MAX_AGE
    ) {
      return saved.value;
    }
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return "unknown";
}

export function getConsent(): AnalyticsConsent {
  if (typeof window === "undefined" || !analyticsEnabled) return "unknown";
  if (consent === null) consent = readConsent();
  return consent;
}

export function isAnalyticsActive(): boolean {
  return (
    typeof window !== "undefined" &&
    analyticsEnabled &&
    getConsent() === "granted"
  );
}

type Snapshot = { consent: AnalyticsConsent; settingsOpen: boolean };
let snapshot: Snapshot = { consent: "unknown", settingsOpen: false };
const serverSnapshot: Snapshot = { consent: "unknown", settingsOpen: false };

function emit() {
  snapshot = { consent: getConsent(), settingsOpen };
  listeners.forEach((listener) => listener());
}

export function subscribeAnalytics(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getAnalyticsSnapshot(): Snapshot {
  const value = getConsent();
  if (snapshot.consent !== value || snapshot.settingsOpen !== settingsOpen) {
    snapshot = { consent: value, settingsOpen };
  }
  return snapshot;
}

export function getServerAnalyticsSnapshot(): Snapshot {
  return serverSnapshot;
}

export function openAnalyticsSettings() {
  settingsOpen = true;
  emit();
}

function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] =
    disabled;
}

function clearAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = [""];
  for (let i = 0; i < parts.length - 1; i++) {
    domains.push(parts.slice(i).join("."));
  }
  const paths = Array.from(new Set(["/", BASE_PATH || "/"]));
  for (const name of names) {
    for (const domain of domains) {
      for (const path of paths) {
        document.cookie = `${name}=; Max-Age=0; path=${path}${
          domain ? `; domain=${domain}` : ""
        }; SameSite=Lax`;
      }
    }
  }
}

function applyConsent(value: AnalyticsConsent) {
  consent = value;
  settingsOpen = false;
  if (value === "granted") {
    setDisabled(false);
    if (initialized) {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
    }
  } else {
    setDisabled(true);
    if (initialized) {
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      // Drop queued events that have not yet been processed by the Google tag.
      if (window.dataLayer) {
        for (let i = window.dataLayer.length - 1; i >= 0; i--) {
          const entry = window.dataLayer[i] as ArrayLike<unknown>;
          if (entry && entry[0] === "event") window.dataLayer.splice(i, 1);
        }
      }
    }
    currentPage = null;
    clearAnalyticsCookies();
  }
  emit();
}

export function setAnalyticsConsent(value: "granted" | "denied") {
  if (!analyticsEnabled) return;
  try {
    window.localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ value, at: Date.now() }),
    );
  } catch {
    // Keep the choice in memory for this visit.
  }
  applyConsent(value);
}

export function syncAnalyticsConsent() {
  if (!analyticsEnabled) return;
  const next = readConsent();
  if (next !== consent) applyConsent(next);
}

export function isConsentStorageKey(key: string | null) {
  return key === CONSENT_KEY || key === null;
}

export function rememberLanding(isNotFound = false) {
  notFoundPage = isNotFound;
  if (!landing) {
    landing = {
      location: isNotFound
        ? `${window.location.origin}${BASE_PATH}/404/`
        : sanitizeUrl(window.location.href),
      referrer: sanitizeUrl(document.referrer),
    };
  }
}

function describePage() {
  const path = notFoundPage ? "/404/" : stripBasePath(window.location.pathname);
  const parts = path.split("/").filter(Boolean);
  const locale =
    parts[0] === "ar" || parts[0] === "en"
      ? parts[0]
      : document.documentElement.lang === "en"
        ? "en"
        : "ar";
  const first = parts[1] ?? "";
  const second = parts[2] ?? "";
  let type = first || "home";
  let contentId = "";
  if (notFoundPage) type = "not_found";
  else if (first === "products" && second) {
    type = "product";
    contentId = second;
  } else if (first === "guides" && second) {
    type = "guide";
    contentId = second;
  } else if (first === "areas" && second) {
    type = "area";
    contentId = second;
  } else if (SERVICES.has(first)) {
    type = "service";
    contentId = first;
  }
  const location = notFoundPage
    ? `${window.location.origin}${BASE_PATH}/404/`
    : sanitizeUrl(window.location.href);
  return { path, locale, type, contentId, location };
}

function pageContext(page: PageState): AnalyticsParams {
  const info = describePage();
  const context: AnalyticsParams = {
    page_location: page.location,
    page_referrer: page.referrer,
    page_title: notFoundPage
      ? "404 — Page Not Found"
      : document.title.trim() ||
        document.querySelector("main h1")?.textContent?.trim() ||
        "SH Electrical & Control Systems",
    page_path: page.path.slice(0, 100),
    page_type: page.type,
    content_group: page.type,
    site_language: page.locale,
  };
  if (info.contentId) context.content_id = info.contentId.slice(0, 100);
  page.context = context;
  return context;
}

function send(name: string, params: AnalyticsParams) {
  if (!isAnalyticsActive() || !window.gtag) return;
  const clean: AnalyticsParams = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    if (
      typeof value === "string" &&
      !["page_location", "page_referrer", "page_title"].includes(key)
    ) {
      clean[key] = value.slice(0, 100);
    } else {
      clean[key] = value;
    }
  }
  window.gtag("event", name, { ...clean, send_to: GA_ID });
}

function initialize(page: PageState) {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // Google tag requires the Arguments object, not a rest array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
  const gtag = window.gtag;
  const advertising = {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
  gtag("consent", "default", { ...advertising, analytics_storage: "denied" });
  gtag("consent", "update", { ...advertising, analytics_storage: "granted" });

  const context = pageContext(page);
  gtag("set", {
    ...context,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  gtag("js", new Date());

  const attribution: AnalyticsParams = {};
  // Preserve the original campaign if the visitor navigated before consenting.
  if (landing && landing.location !== page.location) {
    const params = new URL(landing.location).searchParams;
    for (const [key, field] of Object.entries(CAMPAIGNS)) {
      const value = params.get(key);
      if (value) attribution[field] = value;
    }
    if (landing.referrer) attribution.page_referrer = landing.referrer;
  }

  gtag("config", GA_ID, {
    ...context,
    ...attribution,
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  initialized = true;

  const script = document.createElement("script");
  script.id = "sh-google-analytics";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(script);
}

const pageListeners = new Set<() => void>();

export function onAnalyticsPageChange(listener: () => void) {
  pageListeners.add(listener);
  return () => {
    pageListeners.delete(listener);
  };
}

/** Record the current page once. Returns true when a new page view was sent. */
export function ensurePageView(isNotFound = notFoundPage): boolean {
  if (!isAnalyticsActive()) return false;
  notFoundPage = isNotFound;
  rememberLanding(isNotFound);
  const info = describePage();
  if (currentPage?.key === info.location) return false;

  const previous = currentPage;
  if (previous) pageListeners.forEach((listener) => listener());

  const page: PageState = {
    key: info.location,
    location: info.location,
    path: info.path,
    referrer: previous ? previous.location : (landing?.referrer ?? ""),
    type: info.type,
    locale: info.locale,
    scroll: new Set(),
    sections: new Set(),
  };
  currentPage = page;

  try {
    if (!initialized) initialize(page);
    const context = pageContext(page);
    window.gtag?.("set", {
      ...context,
      content_id: context.content_id ?? "",
    });
    send("page_view", context);
    if (info.type === "product") {
      send("view_item", {
        ...context,
        product_id: info.contentId,
        items: [{ item_id: info.contentId, item_name: info.contentId }],
      });
    }
  } catch {
    // Analytics must never interrupt browsing or quote requests.
  }
  return true;
}

export function trackEvent(name: string, params: AnalyticsParams = {}) {
  if (!isAnalyticsActive()) return;
  try {
    ensurePageView();
    if (!currentPage) return;
    send(name, { ...pageContext(currentPage), ...params });
  } catch {
    // Ignore analytics failures.
  }
}

export function getCurrentAnalyticsPage() {
  return currentPage;
}

/** Send an event for the page being left, before the next page view. */
export function trackPreviousPageEvent(name: string, params: AnalyticsParams) {
  if (!isAnalyticsActive() || !currentPage?.context) return;
  try {
    send(name, { ...currentPage.context, ...params });
  } catch {
    // Ignore analytics failures.
  }
}

export function analyticsSection(element: Element): string {
  const container = element.closest(
    "[data-analytics-section], section, header, footer, [role='dialog']",
  );
  if (!container) return element.closest("main") ? "main" : "page";
  const explicit = container.getAttribute("data-analytics-section");
  if (explicit) return slugify(explicit);
  if (container.id && /^[a-zA-Z0-9_-]+$/.test(container.id)) {
    return slugify(container.id);
  }
  const tag = container.tagName.toLowerCase();
  if (tag === "header" || tag === "footer") return tag;
  if (container.getAttribute("role") === "dialog") return "dialog";
  const sections = Array.from(document.querySelectorAll("main section"));
  const index = sections.indexOf(container);
  return index >= 0 ? `section_${index + 1}` : "main";
}

export function safePanel(value: string | null | undefined): string | undefined {
  return value && PANELS.has(value) ? value : undefined;
}
