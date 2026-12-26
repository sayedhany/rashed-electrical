# Google Analytics 4

The site uses GA4 only, with Measurement ID `G-5X87FQNNK8`. This ID is the default, so no Vercel environment variable is required.

## Activate

1. In [Google Analytics](https://analytics.google.com/), open the **Web** data stream for `https://shh-electrical.vercel.app` (`G-5X87FQNNK8`).
2. In the web data stream, turn **Enhanced measurement off**. The site records these interactions itself. Leaving Enhanced measurement on can duplicate events and allow automatic outbound-click tracking to collect link URLs.
3. Deploy the site.
4. Open the live site and check **Reports → Realtime**.

To use a different stream, set `NEXT_PUBLIC_GA_ID` in Vercel and redeploy. `NEXT_PUBLIC_*` values are embedded during the build. If you also deploy through GitHub Actions, pass the same variable to the build step.

Local and preview visits are also sent to this stream unless the visitor has disabled analytics. Use a separate test ID in `.env.local` to keep test visits out of production reports.

## Events

| Event | When it is sent |
| --- | --- |
| `page_view` | Initial page load and each client-side navigation, including back/forward navigation |
| `ui_click` | Every click on a link, button, disclosure, or form control |
| `scroll_depth` | When 25%, 50%, 75%, or 100% of the document becomes visible; once per milestone per page view |
| `section_view` | When a section remains visible for 500 ms; once per page view |
| `quote_cta_click` | Request a Quote link |
| `whatsapp_click`, `phone_click`, `email_click` | Contact links |
| `outbound_click` | Other external links |
| `view_item`, `select_item` | Product detail view and product link selection |
| `file_download` | Catalog or other file download |
| `faq_toggle`, `details_toggle` | Opening or closing an FAQ or other disclosure |
| `video_start`, `video_complete` | Starting the overview video; native video completion |
| `image_preview` | Opening an image preview |
| `language_change` | Switching between Arabic and English |
| `quote_form_start` | First change in the quote form |
| `quote_form_select` | Choosing a panel type, power unit, voltage, or brand tier |
| `quote_form_error` | Validation, submission, or network error |
| `generate_lead` | Quote form successfully delivered through Formspree |
| `quote_whatsapp_handoff` | Quote form opens a prefilled WhatsApp message |
| `quote_form_abandon` | Leaving a page after starting the quote form without completing it |

Each interactive click sends `ui_click`, plus a more specific event when one applies.

A WhatsApp click or handoff does not confirm that the visitor sent a message. Compare these events with the conversations received on WhatsApp.

## GA4 reports

Mark these events as **key events** under Admin → Events: `generate_lead`, `quote_whatsapp_handoff`, `whatsapp_click`, and `phone_click`.

To filter reports by custom details, create event-scoped custom dimensions under Admin → Custom definitions for:

- `site_language`
- `page_type`
- `element_id`
- `section_name`
- `panel_type`
- `brand_tier`
- `supply_voltage`
- `product_id`
- `content_id`
- `link_path`
- `form_field`
- `selection_value`
- `form_location`
- `error_type`
- `lead_method`
- `target_language`

`percent_scrolled` can be registered as a custom dimension or custom metric.

A useful funnel is `page_view` → `quote_form_start` → `generate_lead`. Build a separate funnel ending in `quote_whatsapp_handoff` if quotes are sent through WhatsApp.

Tag campaign links with UTM parameters, for example:
`https://shh-electrical.vercel.app/ar/?utm_source=linkedin&utm_medium=social&utm_campaign=ats_launch`

## Add tracking to new elements

Links and buttons are detected automatically. Add a stable, language-independent identifier when a clearer name is needed:

```tsx
<button data-track="workshop_open_gallery">…</button>
<section data-analytics-section="workshop_gallery">…</section>
```

Use `data-track-event` to send an additional named event. Never put customer information in tracking attributes.

## Privacy

Google Analytics loads automatically by default. Visitors can disable or re-enable it through **Analytics settings** in the footer or on the privacy page. Disabling analytics stops GA4 and removes its cookies. The browser remembers this choice until the visitor changes it or clears its storage.

The implementation does not send names, phone numbers, project locations, quote notes, or prefilled WhatsApp messages. Page URLs retain only approved campaign and product-selection parameters. Unknown 404 paths are reported as `/404/`.
