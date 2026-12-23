# frej-theme

The Grav theme for [frejwedlund.se](https://frejwedlund.se).

`.cpanel.yml` copies the theme into the site when cPanel deploys this repository. Settings, drafts and photos of the pages are not stored here.

`pages/` holds the texts of pages that were changed from here. `deploy-pages.sh` puts them on the site, but leaves a page alone if it has been edited in the Grav admin since.
