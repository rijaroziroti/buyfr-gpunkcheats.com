# Search Console workflow (cheats-marathon.net)

1. Add the **domain** property for `cheats-marathon.net` in [Google Search Console](https://search.google.com/search-console).
2. Under **Sitemaps**, submit: `https://cheats-marathon.net/sitemap-index.xml`
3. After deploy, use **URL inspection** on:

| Intent | URL |
|--------|-----|
| Home / buy | `/` |
| Products hub | `/products/marathon-cheats/` |
| Loader status | `/status/` |
| Safety guide | `/blog/are-marathon-cheats-safe/` |
| ESP guide | `/blog/esp/` |
| HWID spoofer | `/products/marathon-cheats/hwid-spoofer/` |

Legacy host and path redirects are defined in `public/_redirects`.