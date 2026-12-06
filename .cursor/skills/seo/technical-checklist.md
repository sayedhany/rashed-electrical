# Technical SEO checklist

Run before launch and after major route changes.

## Crawl & index

```
- [ ] Production HTTPS only (redirect HTTP → HTTPS)
- [ ] www / apex: one canonical host
- [ ] robots.txt allows marketing pages
- [ ] sitemap lists all locale URLs; lastmod accurate
- [ ] No index on thank-you, API, preview, staging
- [ ] Soft 404s avoided (real 404 page)
```

## Head

```
- [ ] Unique title & description EN + AR
- [ ] canonical per locale URL
- [ ] hreflang complete + x-default
- [ ] favicon + apple-touch-icon
- [ ] theme-color ≈ navy #0F233C
- [ ] OG image ≥ 1200×630; absolute URL
```

## Content semantics

```
- [ ] Single H1
- [ ] H2 for solutions / quality / contact
- [ ] Lists/links are real <a> hrefs (not click-only divs)
- [ ] Quote form section has reachable id for deep links
```

## Performance (SEO-adjacent)

```
- [ ] Hero image modern format (WebP/AVIF) + sized width/height
- [ ] Lazy-load below-fold images
- [ ] Fonts: preconnect + font-display swap; Arabic + Latin
- [ ] Lighthouse SEO ≥ 90; fix crawlable link / meta issues
```

## Mobile

```
- [ ] viewport meta set
- [ ] Tap targets for Call / WhatsApp / CTA
- [ ] No horizontal scroll RTL or LTR
```

## Search Console after go-live

```
- [ ] Property verified
- [ ] Sitemap submitted
- [ ] URL inspection on /ar and /en homepages
- [ ] Monitor “Unparsable hreflang” / duplicate without canonical
```
