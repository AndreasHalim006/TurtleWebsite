"""Package and verify a production Astro build for extraction at the domain root."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
dist = root / "dist"
archive = root / "aristurtle-plesk.zip"
files = {p.relative_to(dist).as_posix(): p for p in dist.rglob("*") if p.is_file()}
required = {"index.html", "404.html", "share.jpg", "robots.txt", "sitemap.xml"}
if required - files.keys() or any(name.startswith("admin/") for name in files):
    raise SystemExit("Missing production files or unexpected admin editor. Rebuild first.")
if "Sitemap: https://www.aristurtle.gr/sitemap.xml" not in files["robots.txt"].read_text():
    raise SystemExit("Expected the www.aristurtle.gr production build.")
for name, path in files.items():
    if name.endswith(".html") and name != "404.html":
        html = path.read_text(encoding="utf-8")
        if "noindex" in html or "/TurtleWebsite/" in html:
            raise SystemExit(f"Preview page found in production output: {name}")

with ZipFile(archive, "w", ZIP_DEFLATED, compresslevel=1) as package:
    for name in sorted(files):
        package.write(files[name], name)

with ZipFile(archive) as package:
    if set(package.namelist()) != files.keys() or package.testzip() is not None:
        raise SystemExit("Archive verification failed.")
print(f"Verified {len(files)} files in {archive.name} ({archive.stat().st_size:,} bytes)")
