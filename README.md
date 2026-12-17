# The Oso Roll

CMS 2 final project · Diana Ibarra

[Visit the restaurant site](http://btcsoftware.pro/dibarra2/ibarra-osoroll/) · [Search the menu](http://btcsoftware.pro/dibarra2/ibarra-osoroll/ibarra-app/)

I built a WordPress site for a fictional Japanese and Mexican restaurant in Rockford, Illinois. I wanted the restaurant staff to be able to change a dish in one place. The WordPress menu and the separate JavaScript menu both use the menu items saved in WordPress.

## What I built

- [Child theme](themes/theosoroll/) — I used Twenty Twenty-Five as the parent theme. I set up colors, fonts and spacing in `theme.json` and added a light variation, restaurant patterns and templates for posts, menu items and Contact Us.
- [Oso Roll Core](plugins/osoroll-core/) — My plugin adds shortcodes for the latest, trending and full menus, loads the menu stylesheet, adds a call to action to blog posts and registers an events pattern.
- [Menu app](ibarra-app/) — I used HTML, CSS and JavaScript to fetch menu items and categories through the WordPress REST API. Visitors can search by name or filter by category and see pictures, prices and calories.

## Installation

1. Start with a working WordPress installation. Install Twenty Twenty-Five and leave it installed.
2. Copy `themes/theosoroll` to `wp-content/themes/theosoroll`. Activate the child theme under Appearance → Themes.
3. Copy `plugins/osoroll-core` to `wp-content/plugins/osoroll-core`. Activate Oso Roll Core under Plugins.
4. Activating the Oso Roll Core plugin registers the Menu Items custom post type, Menu Categories taxonomy, and four custom fields for price, dietary information, spice level, and calories. The plugin also enables REST API support for these features. I used Custom Post Type UI and Advanced Custom Fields during development, but these registrations are included in my custom plugin.
5. Restore the site database and uploads from a private backup to reproduce the original content and settings. For a clean demo, create sample menu items, assign categories, add pictures and field values, and publish them. Follow the [plugin instructions](plugins/osoroll-core/) to add the menu shortcodes to a page.
6. Copy `ibarra-app` into the WordPress root beside `wp-admin`. Save Settings → Permalinks with a pretty permalink structure. Open `/ibarra-app/` under the site URL and test a category and a search.

The repository contains my code. The database, media library, passwords and backup archives stay private.

## Launch records

[Migration log](migration-log.md) · [Launch checklist](launch-checklist.md)
