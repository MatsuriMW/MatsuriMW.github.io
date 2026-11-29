import base64
from datetime import datetime
import hashlib
from html import escape
import json
import os
from pathlib import Path
import re
import sys
from urllib.error import HTTPError
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

PAGE = Path("portfolio/journal-workflow/index.html")
SHANGHAI = ZoneInfo("Asia/Shanghai")
PLUGINS = (
    ("agent-deck", "obsidian-agent-deck", "Agent Deck"),
    ("nautilus-spiral", "nautilus-spiral", "Nautilus Spiral"),
)
VERSION = re.compile(r"v?(\d+\.\d+\.\d+)")
LATEST_LABEL = '<span class="jw-latest-tag" data-i18n-en="Latest">最新</span>'
ENTRY = re.compile(
    r'<li(?: class="is-latest")?><div class="pj-v"><b>v([\d.]+)</b>'
    r'<time>[^<]+</time>.*?</div>(<ul>.*?</ul>)</li>',
    re.S,
)


def request(path, *, raw=False):
    headers = {"Accept": "application/vnd.github.raw+json" if raw else "application/vnd.github+json"}
    if token := os.environ.get("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {token}"
    with urlopen(Request("https://api.github.com/" + path, headers=headers), timeout=20) as response:
        return response.read().decode() if raw else json.load(response)


def releases(repo):
    items = request(f"repos/MatsuriMW/{repo}/releases?per_page=30")
    stable = {}
    for item in items:
        version = VERSION.fullmatch(item["tag_name"])
        if not version or item["draft"] or item["prerelease"] or not item["published_at"]:
            continue
        stable.setdefault(version[1], item)
    versions = sorted(stable, key=lambda version: tuple(map(int, version.split("."))), reverse=True)
    if not versions:
        raise ValueError(f"{repo} returned no stable releases")
    return [(version, stable[version]) for version in versions[:6]]


def change_sections(markdown):
    pieces = re.split(r"(?m)^##[ \t]+\[?v?(\d+\.\d+\.\d+)\]?(?:[ \t]+.*)?$", markdown)
    return dict(zip(pieces[1::2], pieces[2::2], strict=True))


def summary(markdown):
    bullets = []
    for line in re.findall(r"(?m)^[-*] (.+)$", markdown):
        heading = re.match(r"\*\*(.+?)\*\*[：:]", line)
        if heading:
            line = heading[1].split("（[", 1)[0]
        line = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", line)
        line = re.sub(r"^v?\d+\.\d+\.\d+:\s*", "", line).replace("**", "").replace("`", "")
        if line.strip():
            bullets.append(line.strip())
    return bullets[:2]


def replace_region(page, pattern, replacement):
    page, count = re.subn(pattern, replacement, page, flags=re.S)
    if count != 1:
        raise ValueError(f"Expected one matching page region, found {count}: {pattern}")
    return page


def refresh_changelog(page, repo, name, recent, fallback):
    heading = re.escape(f'<div class="pj-loghead"><h3 data-i18n-en="{name}">')
    pattern = rf'({heading}[^<]+</h3>)<span class="pj-logver">v[\d.]+</span></div><ol>(.*?)</ol>'

    def update(match):
        existing = dict(ENTRY.findall(match[2]))
        if not existing:
            raise ValueError(f"Could not read the current {name} changelog")
        rows = []
        for index, (version, release) in enumerate(recent):
            published = datetime.fromisoformat(release["published_at"]).astimezone(SHANGHAI).date()
            body = existing.get(version)
            if body is None:
                bullet_points = summary(release.get("body") or "") or summary(fallback.get(version, ""))
                notes = "".join(f"<li>{escape(point)}</li>" for point in bullet_points)
                tag = escape(release["tag_name"], quote=True)
                link = f"https://github.com/MatsuriMW/{repo}/releases/tag/{tag}"
                body = f'<ul>{notes}<li><a href="{link}" data-i18n-en="Release notes on GitHub">在 GitHub 查看发布说明</a></li></ul>'
            item = '<li class="is-latest">' if index == 0 else "<li>"
            label = LATEST_LABEL if index == 0 else ""
            rows.append(f'{item}<div class="pj-v"><b>v{version}</b><time>{published}</time>{label}</div>{body}</li>')
        return f'{match[1]}<span class="pj-logver">v{recent[0][0]}</span></div><ol>{"".join(rows)}</ol>'

    return replace_region(page, pattern, update)


def render(page, counts, stars, recent, fallback):
    (deck_downloads, spiral_downloads), (deck_stars, spiral_stars) = counts, stars
    deck_version, spiral_version = [items[0][0] for items in recent]
    downloads, total_stars = sum(counts), sum(stars)
    cards = (
        '<div class="grid pf-stats pf-stats--3">'
        f'<div><b>v{deck_version}</b><span data-i18n-en="Agent Deck Latest&lt;br&gt;Nautilus Spiral v{spiral_version}">'
        f'Agent Deck 最新版本<br>螺旋日程 v{spiral_version}</span></div>'
        f'<div><b data-n={downloads}>{downloads}</b><span data-i18n-en="Obsidian Community Downloads&lt;br&gt;'
        f'Agent Deck {deck_downloads} · Spiral {spiral_downloads}">次 Obsidian 市场下载<br>'
        f'Agent Deck {deck_downloads} · 螺旋日程 {spiral_downloads}</span></div>'
        f'<div><b data-n={total_stars}>{total_stars}</b><span data-i18n-en="GitHub Stars (Combined)&lt;br&gt;'
        f'Agent Deck {deck_stars} · Spiral {spiral_stars}">个 GitHub Star（合计）<br>'
        f'Agent Deck {deck_stars} · 螺旋日程 {spiral_stars}</span></div></div>'
    )
    page = replace_region(
        page, r'<div class="grid pf-stats pf-stats--3">.*?(?=<section class="pf-sec" id="download">)', cards
    )
    page = replace_region(
        page, r'<span class="jw-ver-pills"><span>Agent Deck v[\d.]+</span><span>Nautilus Spiral v[\d.]+</span></span>',
        f'<span class="jw-ver-pills"><span>Agent Deck v{deck_version}</span><span>Nautilus Spiral v{spiral_version}</span></span>',
    )
    for (_, repo, name), items, version in zip(PLUGINS, recent, (deck_version, spiral_version), strict=True):
        page = refresh_changelog(page, repo, name, items, fallback if repo == "obsidian-agent-deck" else {})
        page = replace_region(
            page, r'<span class="pj-logver">v[\d.]+</span>(?=</div><h3[^>]*>' + re.escape("螺旋日程 Nautilus Spiral" if name == "Nautilus Spiral" else name) + r'</h3>)',
            f'<span class="pj-logver">v{version}</span>',
        )
    return page


def main():
    original = PAGE.read_bytes()
    stats = json.loads(request("repos/obsidianmd/obsidian-releases/contents/community-plugin-stats.json", raw=True))
    counts = [stats[plugin_id]["downloads"] for plugin_id, _, _ in PLUGINS]
    stars = [request(f"repos/MatsuriMW/{repo}")["stargazers_count"] for _, repo, _ in PLUGINS]
    if any(type(value) is not int or value < 0 for value in counts + stars):
        raise ValueError("Upstream supplied an invalid download or star count")
    recent = [releases(repo) for _, repo, _ in PLUGINS]
    try:
        fallback = change_sections(request(
            "repos/MatsuriMW/obsidian-agent-deck/contents/CHANGELOG.md?ref=" + recent[0][0][1]["tag_name"], raw=True
        ))
    except HTTPError as error:
        if error.code != 404:
            raise
        fallback = {}
    updated = render(original.decode(), counts, stars, recent, fallback).encode()
    for (_, _, name), items, downloads, stargazers in zip(PLUGINS, recent, counts, stars, strict=True):
        print(f"{name} v{items[0][0]}: {downloads} downloads, {stargazers} stars")
    if updated == original:
        print("Page already up to date.")
        return
    payload = {
        "message": "Refresh Journal Workflow plugin statistics and releases",
        "sha": hashlib.sha1(b"blob " + str(len(original)).encode() + b"\0" + original).hexdigest(),
        "branch": "master",
        "content": base64.b64encode(updated).decode(),
    }
    Path(sys.argv[1]).write_text(json.dumps(payload))


if __name__ == "__main__":
    main()
