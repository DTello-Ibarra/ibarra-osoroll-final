# The Oso Roll migration log

December 17, 2026 · Diana Ibarra

I moved my site from `http://ibarra-osoroll.local` to [the class server](http://btcsoftware.pro/dibarra2/ibarra-osoroll/) using UpdraftPlus and FileZilla.

## Before the move

I backed up the database, plugins, themes, uploads and other files with UpdraftPlus and saved a separate copy in OneDrive. I changed hardcoded links in my theme and plugin to use WordPress URLs so the menu and event links would follow the site.

I ran this preview in the Local site shell.

```sh
wp search-replace "http://ibarra-osoroll.local" "http://btcsoftware.pro/dibarra2/ibarra-osoroll" --skip-columns=guid --dry-run
```

![Local WP-CLI dry run showing 46 proposed replacements](docs/dry-run.webp)

The preview found 46 possible replacements and left my local database unchanged. UpdraftPlus handled the actual URL replacement during the restore.

## Moving the site

I installed WordPress in my class folder and used a separate database table prefix so the project could share the school database with my earlier site. I installed UpdraftPlus, transferred the five backup components into `wp-content/updraft` with FileZilla and rescanned the folder. I selected all five components and enabled the option to search and replace the site location.

## Problems and fixes

| What happened | What I did |
|---|---|
| UpdraftPlus warned about the different URL and the change from PHP 8.3 locally to 8.1 on the server. | I used the migration option and tested the pages and menu app on the school server. |
| I saw a login prompt during the restore. | I checked the restore log in FileZilla. It ended with “Restore successful!” I checked the local user list and signed in with the restored WordPress account using my saved password. |
| My reset email never arrived. | The profile still had the local development email. I changed it to my school email and confirmed the update. I changed all three account passwords and tested my new administrator password and authenticator in Incognito. |
| The Contact Us map showed New York and a Google Maps API error. The text was squeezed on mobile. | I replaced the Elfsight widget with a Rockford map embed, removed the unused featured image and switched to two columns. I checked the page on my phone and copied the corrected template into my child theme. |
| The menu app returned a 404. Its folder was outside the WordPress content backup. | I uploaded index.html, style.css and app.js to the ibarra-app folder beside wp-admin. I changed the API path to resolve relative to the app so it would include my school subfolder. |
| Site Health could not detect page caching. | I enabled WP Super Cache. Both test requests returned 200 with matching timestamps. The cache warning cleared. |
| UpdraftPlus reported that no file categories were selected. | I selected plugins, themes, uploads and other content, completed a fresh backup and saved those categories for daily backups. I saved the separate menu app in OneDrive. |

## Verification

I checked Home, Menu, Events & Parties, About and Contact Us in Incognito. The source searches returned zero matches for the local domain. I resolved the Contact Us console error and tested search, filters and custom fields in the live menu app.

Site Health still recommended upgrading PHP and SQL, enabling the optional imagick and intl modules and adding HTTPS. I would ask the hosting administrator to address the server settings.

I saved the permalink settings and opened the five published blog posts and individual menu items. I checked the navigation links, buttons and menu shortcodes. The REST API test post stayed in Draft.

## Security and recovery

Site Health showed WP_DEBUG as Disabled. The dashboard still had theme and plugin file editors, so I added `define( 'DISALLOW_FILE_EDIT', true );` to the live wp-config.php. After I uploaded the change and refreshed the dashboard, both editor links disappeared.

I checked the three roles. Only one account has administrator access. The other accounts are an editor and an author. I saved the five post-migration backup components in OneDrive separately from the original backup. The daily schedule keeps one file backup and one database backup on the server.

## HTTPS plan for a real launch

The class server requires HTTP. For a public launch I would back up first, install a trusted TLS certificate with automatic renewal and test HTTPS before changing both WordPress URLs. I would preview a database URL replacement, review it and apply it while skipping GUIDs. Then I would redirect HTTP to HTTPS, clear caches, check for mixed content and retest login, images, forms, links and the REST app.
