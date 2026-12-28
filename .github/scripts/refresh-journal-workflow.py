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
APP_REPO = "outline-journal-app"
PLUGINS = (
    ("obsidian-agent-deck", "Agent Deck"),
    ("nautilus-spiral", "Nautilus Spiral"),
)
VERSION = re.compile(r"v?(\d+\.\d+\.\d+)")
LATEST_LABEL = '<span class="jw-latest-tag" data-i18n-en="Latest">最新</span>'
ENTRY = re.compile(
    r'<li(?: class="is-latest")?><div class="pj-v"><b>v([\d.]+)</b>'
    r'<time>[^<]+</time>.*?</div>(<ul>.*?</ul>)</li>',
    re.S,
)
MAC_SVG = (
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
    '<path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82'
    '-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 '
    '2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 '
    '3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.64-.78 1.08-1.86.96-2.94-.93.04'
    '-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3"/></svg>'
)
WIN_SVG = (
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
    '<path d="M3 5.5L10.5 4.4v7H3V5.5zm8.5-1.2L21 3v8.4h-9.5V4.3zM3 12.6h7.5v7L3 18.5v-5.9zm8.5 '
    '0H21V21l-9.5-1.3v-7.1z"/></svg>'
)
OS_DETECT_SCRIPT = (
    '<script>(function(){var s=(navigator.userAgentData&&navigator.userAgentData.platform)'
    '||navigator.platform||navigator.userAgent||"";var os=/mac/i.test(s)?"mac":/win/i.test(s)?"win":"";'
    'if(!os)return;var c=document.querySelector(\'.jw-dl-card[data-os="\'+os+\'"]\');'
    'if(!c)return;c.classList.add("is-current-os");var b=c.querySelector(".jw-dl-cur");'
    'if(b)b.hidden=false;})();</script>'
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


def latest_app_release():
    item = request(f"repos/MatsuriMW/{APP_REPO}/releases/latest")
    version = VERSION.fullmatch(str(item.get("tag_name") or ""))
    if not version or item.get("draft") or item.get("prerelease") or not item.get("published_at"):
        raise ValueError(f"{APP_REPO} latest release is missing or invalid")
    return version[1], item


def change_sections(markdown):
    pieces = re.split(r"(?m)^##[ \t]+\[?v?(\d+\.\d+\.\d+)\]?(?:[ \t]+.*)?$", markdown)
    return dict(zip(pieces[1::2], pieces[2::2], strict=True))


def summary(markdown):
    bullets = []
    for line in re.findall(r"(?m)^[-*] (.+)$", markdown):
        heading = re.match(r"\*\*(.+?)\*\*[：:。.]", line)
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


def format_app_label(version):
    major, minor, patch = (int(part) for part in version.split("."))
    return f"0.{patch:02d}" if major == 0 and minor == 0 else version


def bundled_plugins(body):
    versions = []
    for zh, en in (("Agent Deck", "Agent Deck"), ("螺旋日程", "Nautilus Spiral"), ("Nautilus Pomo", "Nautilus Pomo")):
        if match := re.search(rf"(?:{zh}|{en})(?:\s*[（(][^）)\n]+[）)])?\s+v?(\d+\.\d+\.\d+)", body):
            versions.append((f"{zh} {match[1]}", f"{en} {match[1]}"))
    if not versions:
        return ""
    zh, en = zip(*versions, strict=True)
    return f'<p data-i18n-en="Bundled plugins: {", ".join(en)}.">内置插件包括{"、".join(zh)}。</p>'


def windows_package(latest, history):
    def package(release):
        match = re.fullmatch(r'v?(\d+)\.(\d+)\.(\d+)', release['tag_name'])
        if not match or release.get('draft') or release.get('prerelease') or not release.get('published_at'):
            return
        assets = {a['name']: a for a in release.get('assets') or []}
        label = f'0.{int(match[3]):02d}' if match.group(1, 2) == ('0', '0') else '.'.join(match.groups())
        prefix = f'Outline-Journal-{label}-'
        win = assets.get(prefix + 'Windows-x64.zip')
        sha = assets.get(prefix + 'SHA256SUMS.txt')
        if win and sha:
            return label, win, sha['browser_download_url']

    current = package(latest)
    if current:
        return current
    for release in sorted(history() or [], key=lambda item: item.get('published_at') or '', reverse=True):
        found = package(release)
        if found:
            return found
    raise ValueError('No published Windows x64 ZIP with matching checksums')


def refresh_download_section(page, app_release):
    app_version, release = app_release
    app_label = format_app_label(app_version)
    published = datetime.fromisoformat(release["published_at"]).astimezone(SHANGHAI).date()
    assets = release.get("assets") or []

    mac_asset = next((a for a in assets if str(a.get("name", "")).endswith("-macOS-Apple-Silicon.dmg")), None)
    win_label, win_asset, win_sha = windows_package(release, lambda: request(f"repos/MatsuriMW/{APP_REPO}/releases?per_page=100"))
    win_link = "" if win_label == app_label else (
        f'<a target="_blank" href="{escape(win_sha, quote=True)}" rel="noopener" data-i18n-en="Windows {win_label} SHA-256">Windows {win_label} 校验</a>'
    )
    sha_asset = next((a for a in assets if "SHA256SUMS" in str(a.get("name", ""))), None)
    if not mac_asset or not win_asset or not sha_asset:
        raise ValueError(f"{APP_REPO} release {release.get('tag_name')} is missing required assets")

    mac_mib = round(int(mac_asset["size"]) / (1024 * 1024))
    win_mib = round(int(win_asset["size"]) / (1024 * 1024))
    mac_url = escape(mac_asset["browser_download_url"], quote=True)
    win_url = escape(win_asset["browser_download_url"], quote=True)
    sha_url = escape(sha_asset["browser_download_url"], quote=True)
    release_url = escape(release["html_url"], quote=True)

    subject = f"Outline%20Journal%20{app_label}%20Beta"

    section = (
        '<section class="pf-sec" id="download">'
        '<div class="sec-head"><div class="jw-dl-head-top">'
        '<div class="eyebrow" data-i18n-en="DESKTOP APP · OUTLINE JOURNAL">DESKTOP APP · 独立桌面端（OUTLINE JOURNAL）</div>'
        f'<span class="jw-dl-status is-live" data-i18n-en="{app_label} Beta · {published}">{app_label} 测试版 · {published}</span>'
        '</div>'
        '<h2 data-i18n-en="Standalone Desktop App (Outline Journal)">独立桌面端（Outline Journal）</h2>'
        '<p data-i18n-en="Prefer an all-in-one setup without configuring Obsidian plugins? Outline Journal packages the daily outline, Agent Deck, and Nautilus Spiral workflows into a standalone macOS &amp; Windows app — still 100% local plain Markdown.">不想折腾 Obsidian 插件配置？独立桌面端直接打包了大纲日记、Agent Deck 与螺旋日程核心工作流，下载打开即用；数据仍以本地纯 Markdown 为唯一正本。</p>'
        f'{bundled_plugins(release.get("body") or "")}'
        '<p><span data-i18n-en="The desktop app is still in beta, so you may run into bugs. If you do, feel free to email me.">桌面端目前仍是测试版，可能会遇到较多 Bug。有问题欢迎发邮件联系我。</span> '
        f'<a href="mailto:matsuriismywaifu@gmail.com?subject={subject}">matsuriismywaifu@gmail.com</a></p>'
        '</div>'
        '<div class="grid jw-dl-grid">'
        '<div class="pf-cell"><article class="card jw-dl-card" data-os="mac">'
        f'<div class="jw-dl-os"><span class="jw-dl-ico">{MAC_SVG}</span>'
        f'<div><h3 data-i18n-en="macOS {app_label}">macOS {app_label}</h3><span class="jw-dl-req" data-i18n-en="macOS 13 or later · Apple Silicon">macOS 13 或更新版本 · Apple Silicon</span></div>'
        '<span class="jw-dl-cur" hidden data-i18n-en="Your OS">当前系统</span></div>'
        '<p class="jw-dl-note" data-i18n-en="Open the disk image and drag Outline Journal into Applications. This beta is not notarized by Apple.">打开磁盘映像，将 Outline Journal 拖到「应用程序」。这个测试版未经过 Apple 公证。</p>'
        '<ul class="jw-dl-list"><li class="jw-dl-item">'
        f'<div class="jw-dl-meta"><b data-i18n-en="Apple Silicon disk image">Apple Silicon 磁盘映像</b><span class="jw-dl-spec">.dmg · {mac_mib} MiB</span></div>'
        f'<a class="jw-dl-btn is-primary" target="_blank" href="{mac_url}" download rel="noopener noopener" data-i18n-en="Download">下载</a>'
        '</li></ul></article></div>'
        '<div class="pf-cell"><article class="card jw-dl-card" data-os="win">'
        f'<div class="jw-dl-os"><span class="jw-dl-ico">{WIN_SVG}</span>'
        f'<div><h3 data-i18n-en="Windows {win_label}">Windows {win_label}</h3><span class="jw-dl-req" data-i18n-en="Windows 10 / 11 · 64-bit (x64)">Windows 10 / 11 · 64 位（x64）</span></div>'
        '<span class="jw-dl-cur" hidden data-i18n-en="Your OS">当前系统</span></div>'
        '<p class="jw-dl-note" data-i18n-en="Extract the ZIP, then open Outline Journal.exe from the extracted folder. This beta is unsigned.">解压后，在解压目录里打开 Outline Journal.exe。这个测试版未做代码签名。</p>'
        '<ul class="jw-dl-list"><li class="jw-dl-item">'
        f'<div class="jw-dl-meta"><b data-i18n-en="Windows x64 ZIP">Windows x64 压缩包</b><span class="jw-dl-spec">.zip · {win_mib} MiB</span></div>'
        f'<a class="jw-dl-btn is-primary" target="_blank" href="{win_url}" download rel="noopener noopener" data-i18n-en="Download">下载</a>'
        '</li></ul></article></div>'
        '</div>'
        '<div class="jw-dl-foot">'
        '<span data-i18n-en="Already using Obsidian? Install the plugins directly from Obsidian Community Plugins:">已有 Obsidian？也可直接从社区插件市场安装：</span>'
        '<a target="_blank" rel="noopener" href="https://community.obsidian.md/plugins/agent-deck">Agent Deck</a>'
        '<a target="_blank" rel="noopener" href="https://community.obsidian.md/plugins/nautilus-spiral" data-i18n-en="Nautilus Spiral">螺旋日程</a>'
        f'<a target="_blank" href="{sha_url}" rel="noopener noopener" data-i18n-en="{app_label} SHA-256">{app_label} 校验</a>{win_link}'
        f'<a target="_blank" href="{release_url}" rel="noopener noopener" data-i18n-en="Release files">全部发布文件</a>'
        '</div>'
        f'{OS_DETECT_SCRIPT}'
        '</section>'
    )
    return replace_region(page, r'<section class="pf-sec" id="download">.*?</section>', section)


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


def render(page, recent, fallback, app_release):
    deck_version, spiral_version = [items[0][0] for items in recent]
    page = refresh_download_section(page, app_release)
    page = replace_region(
        page, r'<span class="jw-ver-pills"><span>Agent Deck v[\d.]+</span><span>Nautilus Spiral v[\d.]+</span></span>',
        f'<span class="jw-ver-pills"><span>Agent Deck v{deck_version}</span><span>Nautilus Spiral v{spiral_version}</span></span>',
    )
    for (repo, name), items, version in zip(PLUGINS, recent, (deck_version, spiral_version), strict=True):
        page = refresh_changelog(page, repo, name, items, fallback if repo == "obsidian-agent-deck" else {})
        page = replace_region(
            page, r'<span class="pj-logver">v[\d.]+</span>(?=</div><h3[^>]*>' + re.escape("螺旋日程 Nautilus Spiral" if name == "Nautilus Spiral" else name) + r'</h3>)',
            f'<span class="pj-logver">v{version}</span>',
        )
    return page


def main():
    original = PAGE.read_bytes()
    recent = [releases(repo) for repo, _ in PLUGINS]
    app_release = latest_app_release()
    try:
        fallback = change_sections(request(
            "repos/MatsuriMW/obsidian-agent-deck/contents/CHANGELOG.md?ref=" + recent[0][0][1]["tag_name"], raw=True
        ))
    except HTTPError as error:
        if error.code != 404:
            raise
        fallback = {}
    updated = render(original.decode(), recent, fallback, app_release).encode()
    for (_, name), items in zip(PLUGINS, recent, strict=True):
        print(f"{name} v{items[0][0]}")
    print(f"Outline Journal v{app_release[0]}")
    if updated == original:
        print("Page already up to date.")
        return
    payload = {
        "message": "Refresh Journal Workflow releases",
        "sha": hashlib.sha1(b"blob " + str(len(original)).encode() + b"\0" + original).hexdigest(),
        "branch": "master",
        "content": base64.b64encode(updated).decode(),
    }
    Path(sys.argv[1]).write_text(json.dumps(payload))


if __name__ == "__main__":
    main()
