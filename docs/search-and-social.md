# Search and social sharing

## Maintain page metadata and the sitemap

- Set a distinct title and description on each new page. Pass `seoTitle` and `seoDescription` to `SectionLayout` so the visible heading and introduction can keep their own wording. Pages using `BaseLayout` directly pass `title` and `description`.
- Describe what readers will find on the page. Keep the local context and any material qualifications. The shared layout appends “Arden Hills Fiber” to the title and reuses the title and description for Open Graph and X cards. `socialType` defaults to `website`. Use `article` for a reported story.
- Keep the production URL in [astro.config.mjs](../astro.config.mjs). The shared layout uses it with the page path to make the canonical and Open Graph URLs. Keep links to section anchors in the page body.
- Run `npm run build`. The build hook writes `dist/sitemap.xml` from Astro’s generated page list and writes `dist/robots.txt` with its production URL. New public Astro pages appear automatically. If you add a utility page that should stay out of search, exclude it in the hook and set `noindex` on that page. Add a sitemap modification date only if editorial records establish when that page materially changed.
- Inspect the generated HTML and check that the sitemap lists each public page once, using the same HTTPS URL as its canonical tag.

## Update the sharing image

The editable [artwork](./social-preview.html) uses the site’s colors, system type, and [existing logo](../public/favicon.svg). Open the artwork as a local file in Chromium, open DevTools, and enable the device toolbar. In Responsive mode, set the viewport to 1200 × 630 and the device pixel ratio to 1. If DPR is hidden, enable it from the device toolbar’s menu. Use **Capture screenshot** in the device toolbar menu to export the PNG.

Save the export in `public/`. For a replacement, use a versioned filename and update `socialImage` in [BaseLayout.astro](../src/layouts/BaseLayout.astro) so platforms can fetch a fresh image. Update the alt text if the image copy changes. Confirm the export measures 1200 × 630 and that the text is readable when the card is reduced to about 300 pixels wide. The artwork source stays outside the published site.

## Check Cloudflare after deployment

- In **Workers & Pages → ardenhillsfiber → Domains**, check the **Worker URL** and **Preview** controls. The repository’s Wrangler configuration does not explicitly select either one. Wrangler defaults the main `workers.dev` URL to enabled when no routes are declared in its configuration. Cloudflare automatically adds `noindex` to `workers.dev` preview URLs. The [host-specific headers file](../public/_headers) also applies `X-Robots-Tag: noindex` to static responses on the main and preview `workers.dev` hosts. [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/#workersdev) · [Preview URLs](https://developers.cloudflare.com/workers/previews/custom-domains/) · [Static asset headers](https://developers.cloudflare.com/workers/static-assets/headers/)
- If you only use the production domain, disable the main Worker URL in the dashboard and align the Wrangler configuration with `"workers_dev": false` so a later Wrangler deploy respects that choice. The Preview switch is separate. Keep previews enabled if you use them, or disable them separately.
- If you use a custom preview domain, require Cloudflare Access for private previews or set a hostname-specific `X-Robots-Tag: noindex` for public previews. Apply the same check to any other alternate hostname serving the site. Visit the actual hostnames from the dashboard and verify that each alternate URL is disabled, access-controlled, redirected to production, or returns `noindex`. Production must return no `noindex` and its live `/robots.txt` must include the sitemap URL. Cloudflare may prepend its managed rules, so check the live response. [Cloudflare managed robots.txt](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/) · [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)

## Verify ownership and submit the sitemap

1. In [Google Search Console](https://search.google.com/search-console/), add a **Domain** property for `ardenhillsfiber.org`. Copy the TXT record Google gives you into the domain’s DNS and click **Verify** once the record is visible. If you want to verify only the production HTTPS URL without a DNS change, choose a **URL prefix** property for `https://ardenhillsfiber.org/` and follow the HTML file upload instructions. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. Open the verified property’s **Sitemaps** report, submit `https://ardenhillsfiber.org/sitemap.xml`, and check that Google reads it successfully. Use **URL Inspection** to check the live homepage and confirm Google can fetch it. [Google Sitemaps report](https://support.google.com/webmasters/answer/7451001)
3. In [Bing Webmaster Tools](https://www.bing.com/webmasters/), import the verified Search Console property, or add `https://ardenhillsfiber.org/` and follow Bing’s ownership verification instructions. Bing also offers an XML verification file at the site root. In **Sitemaps**, confirm the imported sitemap or submit `https://ardenhillsfiber.org/sitemap.xml`, then check that Bing processed it. [Bing ownership verification](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) · [Bing Sitemaps](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed)

## Validate live sharing cards

- After deployment, check that [the PNG](https://ardenhillsfiber.org/social-preview.png) is publicly reachable and returns `200` with `Content-Type: image/png`. If the image filename changes, use the new URL from the page metadata.
- Inspect the homepage and at least one inside page in [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) and [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/). Refresh the scrape if old details appear. Compare the title, description, image crop and destination with the live page.
- Check the card in an X draft before publishing. For a raw metadata check, view the page source and look for `twitter:card` set to `summary_large_image` and the page’s absolute `twitter:image` URL.
