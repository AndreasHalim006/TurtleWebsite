# ARISTURTLE production release

The production origin is https://www.aristurtle.gr/. Keep GitHub Pages at /TurtleWebsite/ for development. Its build sets SITE_URL and SITE_BASE in CI and marks pages noindex. Do not copy that build onto Plesk.

## Prepare and upload

1. Use the supplied aristurtle-plesk.zip or regenerate it from v2 with Node 22.12+ and pnpm 11.9.0. In a clean terminal without SITE_URL or SITE_BASE, run `pnpm install --frozen-lockfile`, `pnpm run build` and `python scripts/package-plesk.py` from the repository root.
2. In Plesk File Manager, back up the entire `httpdocs` folder, including hidden files, outside the public directory. Save the existing redirects and hosting settings. Verify the backup opens before replacing files.
3. Keep `httpdocs` as the document root. Upload and extract the ZIP in a temporary folder alongside `httpdocs`. Its top level contains the contents of `dist`. If uploading manually, select everything **inside** `dist`.
4. During a maintenance window, move the previous site's files to a backup folder outside `httpdocs`. Preserve hosting files such as `.well-known` and review any existing `.htaccess` before merging the appropriate rules below. Overwriting alone leaves old routes and the retired `admin` folder accessible. Check especially for `about-us`, `contact`, `garage`, `recruitment`, `seasons` and `subdivisions`. Move the extracted contents into `httpdocs`. Verify `httpdocs/index.html`, `httpdocs/assets/` and `httpdocs/404.html` exist directly at that level. Keep the ZIP outside the web root.
5. Check the home page and each navigation item over HTTPS. Confirm the apex URL reaches www and the HTML has no preview prefix or noindex on public pages. Verify the social image, sitemap, robots, contact details, recruitment form and consent. Check all redirects with and without trailing slash and visit an unknown nested path to verify the branded page returns HTTP 404. Review server 404 logs for older inbound links after launch.
6. If checks fail, move the new release out of `httpdocs`, restore the backed-up contents and server rules, clear hosting caches and verify the previous site. No database changes are required for v2.

## Apache with mod_rewrite and .htaccess

Place these rules in the new document root's .htaccess when Apache handles page requests. The existing sponsors directory already serves /sponsors/. The NE flag preserves the two fragments as described in the [Apache rewrite flags reference](https://httpd.apache.org/docs/2.4/rewrite/flags.html).

```apache
DirectoryIndex index.html
ErrorDocument 404 /404.html
RewriteEngine On
RewriteRule ^about-us/?$ /about/ [R=301,L]
RewriteRule ^seasons/?$ /team/ [R=301,L]
RewriteRule ^garage/?$ /cars/ [R=301,L]
RewriteRule ^subdivisions/?$ /subteams/ [R=301,L]
RewriteRule ^recruitment/?$ "/#recruitment" [R=301,L,NE]
RewriteRule ^contact/?$ "/#contact" [R=301,L,NE]
```

## nginx serving pages directly

Merge these server-level directives with the domain's existing configuration. Keep a single 404 handler. Verify nginx serves index.html for directories. The rules use [nginx return directives](https://nginx.org/en/docs/http/ngx_http_rewrite_module.html#return) and [error_page](https://nginx.org/en/docs/http/ngx_http_core_module.html#error_page).

```nginx
error_page 404 /404.html;
location ~ ^/about-us/?$ { return 301 /about/$is_args$args; }
location ~ ^/seasons/?$ { return 301 /team/$is_args$args; }
location ~ ^/garage/?$ { return 301 /cars/$is_args$args; }
location ~ ^/subdivisions/?$ { return 301 /subteams/$is_args$args; }
location ~ ^/recruitment/?$ { return 301 "/$is_args$args#recruitment"; }
location ~ ^/contact/?$ { return 301 "/$is_args$args#contact"; }
```

If nginx proxies to Apache, determine which server handles these paths before applying rules. Hosting settings, certificate validity, redirects and 404 status still require verification on Plesk.
