# JSON-LD templates

Fill from `docs/CONTACT.md`. Do not invent geo coordinates unless measured. Validate with Google Rich Results Test.

## LocalBusiness / ProfessionalService (homepage)

```json
{
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "SH Electrical & Control Systems",
  "alternateName": "SH للأنظمة الكهربائية والتحكم",
  "url": "https://EXAMPLE.com/ar",
  "telephone": "+201155804733",
  "email": "sayedhany975@gmail.com",
  "image": "https://EXAMPLE.com/og.jpg",
  "description": "Industrial control panels — ATS, VFD, PLC, motor and pump panels — Greater Cairo, Egypt.",
  "areaServed": [
    "Greater Cairo",
    "El Obour",
    "10th of Ramadan",
    "6th of October",
    "Gesr El Suez",
    "El Salam",
    "Ismailia Desert Road"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Gesr El Suez",
    "addressLocality": "Cairo",
    "addressCountry": "EG"
  },
  "sameAs": [],
  "knowsLanguage": ["ar", "en"]
}
```

Add `sameAs` when social/GBP URLs exist.

## WebSite + SearchAction (optional)

Only add `SearchAction` if a real on-site search exists. Otherwise omit.

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "SH Electrical & Control Systems",
  "url": "https://EXAMPLE.com",
  "inLanguage": ["ar", "en"]
}
```

## OfferCatalog (when service pages exist)

Link each solution page as a `Service` with `name` from glossary — no fake prices unless quoting policy allows publishable starting prices.
