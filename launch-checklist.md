# The Oso Roll launch checklist

December 17, 2026 · Week 8, slide 8

## Visitor checks

| Check | Status | Result |
|---|---|---|
| Pages, posts and individual menu items load | Pass | All five pages, five published posts and individual menu items loaded. The REST API test post stayed in Draft. |
| Images load and local links are gone | Fixed | Checked page source on all five pages. Replaced hardcoded URLs and corrected the map. |
| Navigation, forms and shortcodes work | Pass | Navigation links and buttons worked, the menu shortcodes displayed correctly and the menu search returned results. |
| Week 7 REST app | Fixed | Restored the missing app folder and corrected the API path. Search, categories and custom fields worked without console errors. |
| Phone layout | Fixed | Replaced the Contact Us grid with columns and checked the Rockford map and text on a phone. |

## Security and recovery

| Check | Status | Result |
|---|---|---|
| HTTPS and mixed content | Class exception | HTTP required for this server. See the [HTTPS plan](migration-log.md#https-plan-for-a-real-launch). |
| WP_DEBUG is false | Pass | Site Health → Info → WordPress Constants showed WP_DEBUG as Disabled. |
| Dashboard file editing disabled | Fixed | I set DISALLOW_FILE_EDIT to true in wp-config.php and confirmed both file editors disappeared from the dashboard. |
| Administrator two-factor login | Pass | Signed in with the new password and authenticator code in Incognito. |
| No account named admin and appropriate roles | Pass | One administrator, one editor and one author. Changed all three passwords. |
| Fresh backup off the server | Pass | I saved all five post-migration backup components and a separate copy of ibarra-app in OneDrive. |

## Final settings

| Check | Status | Result |
|---|---|---|
| WordPress Address and Site Address | Pass | Both fields showed the school server path in Settings → General. The live site loaded under `http://btcsoftware.pro/dibarra2/ibarra-osoroll`. |
| Permalinks | Pass | I saved Settings → Permalinks after migration and opened internal pages successfully. |
| Caching | Fixed | Matching WP Super Cache timestamps and the Site Health cache warning cleared. |
| Search visibility | Real launch only | Clear “Discourage search engines” under Settings → Reading when the site is ready for public indexing. |
