#!/usr/bin/env python3
"""Check public assets and enforce the deliberately static deployment boundary."""

from __future__ import annotations

import json
import re
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
# No public Markdown files are published into ./website (Decision 0017).
PUBLIC_MARKDOWN_DOWNLOADS: set[str] = set()
# One source-controlled local module, only on the declared interactive Lab workspaces.
LAB_RUNTIME = re.compile(r"_astro/lab-experience\.[A-Za-z0-9_-]+\.js")
LAB_RUNTIME_ROUTES = {
    "lab/autonomous-farm/index.html",
    "lab/ai-software-factory/index.html",
}
WORKSPACE_ROUTES = {
    "lab/autonomous-farm/index.html",
    "lab/ai-software-factory/index.html",
}
# Declared HTML routes that intentionally carry robots noindex (404 + interactive demos).
NOINDEX_HTML_ROUTES = {
    "404.html",
    "lab/autonomous-farm/index.html",
    "lab/ai-software-factory/index.html",
    "lab/agentic-company-harness/index.html",
}
NOINDEX_HEADER_SCOPES = {"/404.html", "/llms.txt"}
WORKSPACE_FRAGMENT = re.compile(r"(scene-([a-z][a-z0-9-]*))~v1-([0-9]{2,3})")
PROTECTED_HEADERS = {
    "content-security-policy": "Content-Security-Policy",
    "referrer-policy": "Referrer-Policy",
    "x-content-type-options": "X-Content-Type-Options",
    "permissions-policy": "Permissions-Policy",
}
STATIC_CSP = {
    "default-src": ("'none'",),
    "script-src": ("'self'",),
    "style-src": ("'self'",),
    "font-src": ("'self'",),
    "img-src": ("'self'",),
    "base-uri": ("'none'",),
    "form-action": ("'none'",),
    "frame-ancestors": ("'none'",),
}
HEADER_NAME = re.compile(r"[!#$%&'*+.^_`|~0-9A-Za-z-]+")
ROBOTS_META_NAMES = {"robots", "googlebot", "googlebot-news", "bingbot"}
ROBOTS_PARAMETERS = {"max-snippet", "max-image-preview", "max-video-preview", "unavailable_after"}
ROBOTS_DIRECTIVE = re.compile(r"([a-z][a-z0-9_-]*)(?:[ \t]*:[ \t]*[^,\s]+)?", re.IGNORECASE)


def suppresses_indexing(value: str, *, agent_prefix: bool = False) -> bool:
    """Find noindex/none flags, keeping directive parameter values separate."""
    for group in value.lower().split(","):
        if agent_prefix:
            prefix = re.match(r"^[ \t]*([a-z][a-z0-9_-]*)[ \t]*:[ \t]*(.*)$", group)
            if prefix and prefix[1] not in ROBOTS_PARAMETERS | {"noindex", "none"}:
                group = prefix[2]
        if any(item[1] in {"noindex", "none"} for item in ROBOTS_DIRECTIVE.finditer(group)):
            return True
    return False


def check_security_headers(text: str) -> list[str]:
    """Protect the existing global policy while allowing independent cache rules.

    Cloudflare combines matching blocks and supports ``! Header`` removal, so a
    correct-looking global substring alone does not establish the final policy.
    """
    errors = []
    definitions = {name: [] for name in PROTECTED_HEADERS}
    scope = None
    # Split only actual file lines; Unicode separators must not become syntax.
    for number, line in enumerate(text.split("\n"), 1):
        line = line.removesuffix("\r")
        value = line.strip(" \t")
        if not value or value.startswith("#"):
            continue
        label = f"_headers:{number}"
        if value.startswith("!"):
            name = value[1:].strip(" \t")
            if not HEADER_NAME.fullmatch(name):
                errors.append(f"{label}: malformed header removal")
            elif name.lower() in PROTECTED_HEADERS:
                errors.append(f"{label}: protected header cannot be removed: {name}")
            elif line[0] not in " \t" or scope is None:
                errors.append(f"{label}: header removal must be indented under a URL rule")
            continue
        if line[0] not in " \t":
            if not (value.startswith("/") or value.startswith("https://")):
                errors.append(f"{label}: expected a URL rule followed by indented headers")
                scope = None
            else:
                scope = value
            continue
        name, separator, header_value = value.partition(":")
        if scope is None or not separator or not HEADER_NAME.fullmatch(name):
            errors.append(f"{label}: malformed header; indent Name: value under a URL rule")
            continue
        name = name.lower()
        if name in PROTECTED_HEADERS or name == "x-robots-tag":
            if any(ord(char) > 126 or (ord(char) < 32 and char != "\t") for char in header_value):
                errors.append(f"{label}: {name} must contain only printable ASCII and horizontal tabs")
                continue
        if name == "x-robots-tag" and scope not in NOINDEX_HEADER_SCOPES and suppresses_indexing(header_value, agent_prefix=True):
            errors.append(f"{label}: X-Robots-Tag must not suppress public indexing outside approved non-indexed scopes")
        if name not in PROTECTED_HEADERS:
            continue
        definitions[name].append((header_value.strip(" \t"), label))
        if scope != "/*":
            errors.append(f"{label}: {PROTECTED_HEADERS[name]} must be defined only under literal /*")

    for name, occurrences in definitions.items():
        header = PROTECTED_HEADERS[name]
        if not occurrences:
            errors.append(f"_headers: missing global {header} under literal /*")
            continue
        if len(occurrences) != 1:
            errors.append(f"_headers: {header} must be defined exactly once; duplicate definitions combine on Cloudflare")
        for value, label in occurrences:
            if name == "content-security-policy":
                directives = {}
                for directive in value.split(";"):
                    tokens = re.split(r"[ \t]+", directive.strip(" \t")) if directive.strip(" \t") else []
                    if not tokens:
                        continue
                    key = tokens[0].lower()
                    if key in directives:
                        errors.append(f"{label}: duplicate Content-Security-Policy directive: {key}")
                    directives[key] = tuple(tokens[1:])
                if directives != STATIC_CSP:
                    errors.append(f"{label}: Content-Security-Policy must match the approved static directive/source policy")
            elif name == "permissions-policy":
                features = {}
                for item in value.split(","):
                    match = re.fullmatch(r"[ \t]*([a-z][a-z0-9-]*)=\( *\)[ \t]*", item)
                    if match is None or match[1] in features:
                        errors.append(f"{label}: Permissions-Policy must disable camera, microphone and geolocation exactly once")
                        break
                    features[match[1]] = ()
                if features != {"camera": (), "microphone": (), "geolocation": ()}:
                    errors.append(f"{label}: Permissions-Policy must disable only camera, microphone and geolocation")
            elif name == "referrer-policy" and value != "strict-origin-when-cross-origin":
                errors.append(f"{label}: Referrer-Policy must be strict-origin-when-cross-origin")
            elif name == "x-content-type-options" and value != "nosniff":
                errors.append(f"{label}: X-Content-Type-Options must be nosniff")
    return errors


def check_redirects(text: str, site: Path) -> list[str]:
    """Validate Cloudflare Pages static redirect rules."""
    errors = []
    seen_sources: set[str] = set()
    for number, line in enumerate(text.split("\n"), 1):
        value = line.removesuffix("\r").strip(" \t")
        if not value or value.startswith("#"):
            continue
        label = f"_redirects:{number}"
        parts = value.split()
        if len(parts) != 3:
            errors.append(f"{label}: expected '<source> <target> <status>'")
            continue
        source, target, status = parts
        if status not in {"301", "302", "308"}:
            errors.append(f"{label}: static redirects must use 301, 302 or 308")
        if not source.startswith("/") or source.startswith("//") or "*" in source:
            errors.append(f"{label}: redirect source must be an explicit same-origin path: {source}")
        if not target.startswith("/") or target.startswith("//"):
            errors.append(f"{label}: redirect target must be a same-origin path: {target}")
        if source == target:
            errors.append(f"{label}: redirect must not loop onto itself: {source}")
        if source in seen_sources:
            errors.append(f"{label}: duplicate redirect source: {source}")
        seen_sources.add(source)
        target_path = urlsplit(target).path
        resolved = (site / unquote(target_path.lstrip("/"))).resolve() if target_path != "/" else (site / "index.html").resolve()
        if resolved.is_dir():
            resolved = resolved / "index.html"
        if not resolved.is_relative_to(site.resolve()) or not resolved.is_file():
            errors.append(f"{label}: redirect target does not exist in built output: {target}")
    return errors


def check_download_headers(text: str, downloads: set[str]) -> list[str]:
    """Require explicit MIME/revalidation rules for any declared Markdown downloads."""
    expected = {"content-type": "text/markdown; charset=utf-8",
                "cache-control": "public, max-age=0, must-revalidate"}
    definitions = {path: {name: [] for name in expected} for path in downloads}
    scope = None
    for line in text.split("\n"):
        line = line.removesuffix("\r")
        value = line.strip(" \t")
        if not value or value.startswith("#"):
            continue
        if line[0] not in " \t":
            scope = value
            continue
        name, _, content = value.partition(":")
        name = name.lower()
        if value.startswith("!"):
            name, content = value[1:].strip(" \t").lower(), "removed"
        if name not in expected or scope is None:
            continue
        pattern = urlsplit(scope).path if scope.startswith("https://") else scope
        pattern = re.escape(pattern).replace(r"\*", ".*")
        pattern = re.sub(r":[a-zA-Z][a-zA-Z0-9_]*", "[^/]+", pattern)
        for path in downloads:
            if re.fullmatch(pattern, "/" + path):
                definitions[path][name].append((scope, content.strip(" \t").lower()))
    errors = []
    for path, headers in definitions.items():
        for name, values in headers.items():
            if values != [("/" + path, expected[name])]:
                errors.append(f"_headers: /{path} needs exactly one literal {name}: {expected[name]}")
    return errors


def valid_workspace_fragment(fragment: str, target: Path, site: Path, doc: Document) -> bool:
    """Accept only a real scene's declared v1 model state on workspace routes."""
    match = WORKSPACE_FRAGMENT.fullmatch(fragment)
    if not match or target.relative_to(site).as_posix() not in WORKSPACE_ROUTES:
        return False
    scenes = [attrs for tag, attrs in doc.tags if tag == "article"
              and "data-scene" in attrs and attrs.get("id") == match[1]
              and attrs.get("data-key") == match[2]]
    if len(scenes) != 1:
        return False
    try:
        table = json.loads(scenes[0].get("data-model") or "")
    except (ValueError, TypeError):
        return False
    return (isinstance(table, dict) and scenes[0].get("data-initial") in table
            and match[3] in table
            and all(re.fullmatch(r"[0-9]{2,3}", key) and isinstance(state, dict)
                    for key, state in table.items()))


class Document(HTMLParser):
    def __init__(self, text: str):
        super().__init__()
        self.tags = []
        self.ids = set()
        self.inline_script = False
        self.in_script = False
        self.schema_data = []
        self.script_buffer = []
        self.is_schema = False
        self.feed(text)

    def handle_data(self, data):
        if self.in_script and self.is_schema:
            self.script_buffer.append(data)
        elif self.in_script and data.strip():
            self.inline_script = True

    def handle_endtag(self, tag):
        if tag == "script":
            if self.is_schema:
                self.schema_data.append("".join(self.script_buffer))
            self.in_script = False
            self.is_schema = False

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.in_script = True
            self.is_schema = next((v for k,v in attrs if k == "type"), None) == "application/ld+json"
            self.script_buffer = []
        attributes = {}
        for name, value in attrs:
            attributes.setdefault(name, value)
        attrs = attributes
        self.tags.append((tag, attrs))
        if attrs.get("id"):
            self.ids.add(attrs["id"])


def validate(root: Path) -> list[str]:
    errors = []
    try:
        config = json.loads((root / "wrangler.json").read_text())
    except (OSError, ValueError) as error:
        return [f"Cannot read wrangler.json: {error}"]
    if config.get("pages_build_output_dir") != "./website":
        errors.append("Only ./website may be published; repository documents must stay outside the asset directory")
    if "main" in config or "assets" in config or (root / "functions").exists():
        errors.append("Static hosting must not configure a Worker script or run_worker_first")
    if config.get("name") != "fidret":
        errors.append("The Cloudflare Pages project must be named fidret")
    site = root / "website"
    for name in ("index.html", "404.html", "favicon.svg", "robots.txt", "sitemap.xml", "_headers"):
        if not (site / name).is_file():
            errors.append(f"Missing public asset: {name}")
    if not site.is_dir():
        return errors
    if site.is_symlink():
        return errors + ["Public output directory must not be a symlink"]
    headers = site / "_headers"
    if headers.is_file() and not headers.is_symlink():
        header_text = headers.read_text(encoding="utf-8")
        errors.extend(check_security_headers(header_text))
        errors.extend(check_download_headers(header_text, {
            path for path in PUBLIC_MARKDOWN_DOWNLOADS if (site / path).is_file()
        }))
    redirects = site / "_redirects"
    if redirects.is_file() and not redirects.is_symlink():
        errors.extend(check_redirects(redirects.read_text(encoding="utf-8"), site))
    files = sorted(site.rglob("*"))
    documents = {}
    for path in files:
        if path.is_symlink():
            errors.append(f"Public assets must not be symlinks: {path.relative_to(site)}")
            continue
        if not path.is_file():
            continue
        suffix = path.suffix.lower()
        relative = path.relative_to(site).as_posix()
        curated_markdown = relative in PUBLIC_MARKDOWN_DOWNLOADS
        approved_runtime = bool(LAB_RUNTIME.fullmatch(relative))
        if path.name.startswith(".") or (suffix not in {".html", ".css", ".svg", ".txt", ".xml", ".woff2", ".png", ".jpg", ".jpeg", ".webp", ".gif"} and path.name not in {"_headers", "_redirects"} and not curated_markdown and not approved_runtime):
            errors.append(f"Unexpected public file type: {path.relative_to(site)}")
        if approved_runtime:
            source = root / "src/scripts/lab-experience.js"
            if not source.is_file() or path.read_bytes() != source.read_bytes():
                errors.append(f"{relative}: Lab runtime must match its approved canonical source")
            if path.stat().st_size > 16000:
                errors.append(f"{relative}: Lab runtime exceeds the 16 KB source budget")
        if suffix in {".html", ".svg", ".txt", ".xml", ".md", ".css", ".js"}:
            text = unescape(path.read_text(encoding="utf-8"))
            if suffix == ".css":
                text = re.sub(r"\\([0-9a-fA-F]{1,6})[ \t\r\n\f]?",
                              lambda match: chr(int(match[1], 16)) if 0 < int(match[1], 16) <= 0x10ffff else "\ufffd", text)
            if "\u2014" in text:
                errors.append(f"{path.relative_to(site)}: public text must not contain em dashes (U+2014)")
        if suffix == ".html":
            documents[path] = Document(path.read_text(encoding="utf-8"))
        if suffix == ".css":
            css = path.read_text()
            if re.search(r"@import", css):
                errors.append(f"External CSS dependencies are not permitted: {path.name}")
            for value in re.findall(r"url\(\s*['\"]?([^)'\"]+)", css):
                url = urlsplit(value.strip())
                if url.scheme or url.netloc:
                    errors.append(f"External CSS dependencies are not permitted: {path.name}")
                    continue
                target = (site / url.path.lstrip("/")) if url.path.startswith("/") else path.parent / url.path
                if not target.resolve().is_relative_to(site.resolve()) or not target.is_file():
                    errors.append(f"{path.name}: missing CSS asset: {value}")
    for path, doc in documents.items():
        relative_html = path.relative_to(site).as_posix()
        if doc.inline_script:
            errors.append(f"{path.name}: inline script content is not permitted")
        for raw in doc.schema_data:
            try:
                graph = json.loads(raw)
                if not isinstance(graph, dict) or graph.get("@context") != "https://schema.org" or not isinstance(graph.get("@graph"), list):
                    raise ValueError("expected a schema.org graph")
            except (ValueError, TypeError):
                errors.append(f"{path.name}: invalid inert structured data")
        if sum(tag == "script" and attrs.get("type") != "application/ld+json" for tag, attrs in doc.tags) > 1:
            errors.append(f"{path.name}: at most one approved Lab runtime is permitted")
        if not any(tag == "html" and attrs.get("lang") == "en" for tag, attrs in doc.tags):
            errors.append(f"{path.name}: missing English document language")
        if not any(tag == "meta" and attrs.get("name") == "viewport" for tag, attrs in doc.tags):
            errors.append(f"{path.name}: missing mobile viewport")
        if sum(tag == "h1" for tag, _ in doc.tags) != 1:
            errors.append(f"{path.name}: expected one primary heading")
        if not any(tag == "main" and attrs.get("id") == "main" and attrs.get("tabindex") == "-1"
                   for tag, attrs in doc.tags):
            errors.append(f"{relative_html}: skip link needs a focusable main destination")
        for tag, attrs in doc.tags:
            if (relative_html not in NOINDEX_HTML_ROUTES and tag == "meta"
                    and (attrs.get("name") or "").strip(" \t\r\n\f").lower() in ROBOTS_META_NAMES
                    and suppresses_indexing(attrs.get("content") or "")):
                errors.append(f"{relative_html}: intended public page must not suppress indexing with robots noindex/none")
            if tag == "script" and attrs.get("type") == "application/ld+json":
                if set(attrs) != {"type"}:
                    errors.append(f"{path.name}: structured data must be inert, with only its MIME type")
                continue
            if tag == "script":
                src = attrs.get("src") or ""
                if (relative_html not in LAB_RUNTIME_ROUTES
                        or set(attrs) != {"src", "type"} or attrs.get("type") != "module"
                        or not src.startswith("/") or not LAB_RUNTIME.fullmatch(src[1:])):
                    errors.append(f"{path.name}: script is outside the approved Lab runtime scope")
            if tag in {"style", "iframe", "form", "object", "embed", "base"}:
                errors.append(f"{path.name}: {tag} is outside this static website's scope")
            if any(key.startswith("on") for key in attrs):
                errors.append(f"{path.name}: inline event handlers are not permitted")
            if "style" in attrs or "srcdoc" in attrs:
                errors.append(f"{path.name}: inline styles and embedded documents are not permitted")
            for attribute in ("href", "src"):
                value = attrs.get(attribute)
                if not value:
                    continue
                url = urlsplit(value)
                if url.scheme or url.netloc:
                    if tag == "a" and (url.scheme != "https" or not url.netloc or url.username or url.password):
                        errors.append(f"{path.name}: unsafe external link: {value}")
                    if tag == "a" and url.netloc.lower() in {"github.com", "www.github.com"}:
                        errors.append(f"{relative_html}: outbound GitHub links are not permitted on public HTML: {value}")
                    if tag != "a" and not (tag == "link" and attrs.get("rel") == "canonical"):
                        errors.append(f"{path.name}: external resource dependency: {value}")
                    continue
                target = ((site / unquote(url.path.lstrip("/"))) if url.path.startswith("/")
                          else (path.parent / unquote(url.path))).resolve() if url.path else path
                if target.is_dir():
                    target = target / "index.html"
                if not target.is_relative_to(site.resolve()) or not target.is_file():
                    errors.append(f"{path.name}: invalid public link: {value}")
                elif (url.fragment and target in documents and unquote(url.fragment) not in documents[target].ids
                      and not valid_workspace_fragment(url.fragment, target, site, documents[target])):
                    errors.append(f"{path.name}: missing link anchor: {value}")
    homepage = documents.get(site / "index.html")
    if homepage and not any(tag == "link" and attrs.get("rel") == "canonical"
                            and attrs.get("href") == "https://fidret.com/" for tag, attrs in homepage.tags):
        errors.append("Homepage canonical must be https://fidret.com/")
    for name in ("favicon.svg", "sitemap.xml"):
        path = site / name
        if path.is_file():
            try:
                ElementTree.parse(path)
            except ElementTree.ParseError:
                errors.append(f"Invalid XML: {name}")
    return errors


def main() -> int:
    errors = validate(ROOT)
    if errors:
        print("Website validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Website OK: public assets, local links, metadata, redirects, and static-only Cloudflare configuration.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
