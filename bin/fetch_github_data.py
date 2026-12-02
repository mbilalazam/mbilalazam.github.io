#!/usr/bin/env python3
"""Fetch the GitHub data that /repositories/ renders, and cache it in _data/.

The repositories page used to embed images from the shared, free
github-readme-stats.vercel.app instance. That instance is regularly paused
when it exhausts its Vercel free tier, and every card on the page breaks at
once. This script removes the runtime dependency: the cards are rendered by
Jekyll from _data/github.yml, which this script refreshes.

Run it manually, or let .github/workflows/deploy.yml refresh the data before
each build. If GitHub is unreachable, the committed _data/github.yml is kept
and the site still builds.

    python3 bin/fetch_github_data.py

Set GITHUB_TOKEN to raise the API rate limit from 60 to 5000 requests/hour.
"""

from __future__ import annotations

import datetime
import json
import os
import sys
import urllib.error
import urllib.request

REPO_ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPOSITORIES_YML = os.path.join(REPO_ROOT, "_data", "repositories.yml")
OUTPUT_YML = os.path.join(REPO_ROOT, "_data", "github.yml")
AVATAR_DIR = os.path.join(REPO_ROOT, "assets", "img", "github")

API = "https://api.github.com"
UA = "jekyll-site-build-script"

# GitHub's own linguist colours, for the languages this site actually uses.
# Anything missing falls back to a neutral grey.
LANGUAGE_COLORS = {
    "C": "#555555",
    "C++": "#f34b7d",
    "CSS": "#663399",
    "Dockerfile": "#384d54",
    "Fortran": "#4d41b1",
    "HTML": "#e34c26",
    "Java": "#b07219",
    "JavaScript": "#f1e05a",
    "Jupyter Notebook": "#DA5B0B",
    "Makefile": "#427819",
    "MATLAB": "#e16737",
    "Mathematica": "#dd1100",
    "Perl": "#0298c3",
    "Python": "#3572A5",
    "R": "#198CE7",
    "Ruby": "#701516",
    "Rust": "#dea584",
    "SCSS": "#c6538c",
    "Shell": "#89e051",
    "TeX": "#3D6117",
    "TypeScript": "#3178c6",
}
FALLBACK_COLOR = "#8b949e"


def api_get(path):
    """GET a GitHub API path, returning parsed JSON."""
    req = urllib.request.Request(API + path, headers=headers())
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.load(resp)


def headers():
    h = {"Accept": "application/vnd.github+json", "User-Agent": UA}
    token = os.environ.get("GITHUB_TOKEN", "").strip()
    if token:
        h["Authorization"] = "Bearer " + token
    return h


def read_repositories_yml():
    """Pull github_users and the grouped repo list out of _data/repositories.yml.

    Parsed by hand so the script needs no third-party YAML library: the file's
    shape is fixed and simple (two flat lists of strings).
    """
    users, repos, section = [], [], None
    with open(REPOSITORIES_YML, encoding="utf-8") as fh:
        for raw in fh:
            line = raw.split("#")[0].rstrip()
            if not line.strip():
                continue
            if not line.startswith((" ", "\t", "-")):
                section = line.split(":")[0].strip()
                continue
            item = line.strip()
            if not item.startswith("- "):
                continue
            value = item[2:].strip().strip("'\"")
            if section == "github_users":
                users.append(value)
            elif section == "repo_groups" and "/" in value and " " not in value:
                repos.append(value)
    return users, repos


def download_avatar(url, login):
    """Save a user's avatar locally so the page serves no third-party images."""
    os.makedirs(AVATAR_DIR, exist_ok=True)
    dest = os.path.join(AVATAR_DIR, login + ".png")
    req = urllib.request.Request(url + "&s=200" if "?" in url else url + "?s=200",
                                 headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = resp.read()
    with open(dest, "wb") as fh:
        fh.write(data)
    return "/assets/img/github/" + login + ".png"


def yaml_str(value):
    """Quote a scalar for YAML, or emit an explicit empty string."""
    if value is None:
        return '""'
    text = str(value).replace("\\", "\\\\").replace('"', '\\"')
    text = text.replace("\n", " ").replace("\r", " ")
    return '"' + text + '"'


def main():
    users, wanted_repos = read_repositories_yml()
    if not users:
        sys.exit("no github_users found in " + REPOSITORIES_YML)

    user_records = {}
    repo_records = {}

    for login in users:
        user = api_get("/users/" + login)

        owned = []
        page = 1
        while True:
            batch = api_get(
                "/users/%s/repos?per_page=100&type=owner&page=%d" % (login, page)
            )
            owned.extend(batch)
            if len(batch) < 100:
                break
            page += 1

        for repo in owned:
            repo_records[repo["full_name"]] = repo

        try:
            avatar = download_avatar(user["avatar_url"], login)
        except (urllib.error.URLError, OSError) as exc:
            print("  ! avatar for %s: %s" % (login, exc), file=sys.stderr)
            avatar = ""

        user_records[login] = {
            "login": login,
            "name": user.get("name") or login,
            "bio": user.get("bio") or "",
            "html_url": user["html_url"],
            "avatar": avatar,
            "public_repos": user.get("public_repos", 0),
            "followers": user.get("followers", 0),
            "total_stars": sum(r.get("stargazers_count", 0) for r in owned),
        }
        print("  user %s (%d repos, %d stars)"
              % (login, user_records[login]["public_repos"],
                 user_records[login]["total_stars"]))

    # Any featured repo not covered by the owner listings (renamed, or owned by
    # an account not in github_users) is fetched on its own.
    for full_name in wanted_repos:
        if full_name not in repo_records:
            try:
                repo_records[full_name] = api_get("/repos/" + full_name)
            except urllib.error.HTTPError as exc:
                print("  ! %s: HTTP %s" % (full_name, exc.code), file=sys.stderr)

    missing = [r for r in wanted_repos if r not in repo_records]

    lines = [
        "# Generated by bin/fetch_github_data.py -- do not edit by hand.",
        "#",
        "# Cached GitHub metadata for /repositories/, so the page renders its own",
        "# cards instead of embedding images from a third-party service that can",
        "# (and does) go down. Refresh with: python3 bin/fetch_github_data.py",
        "fetched_at: " + yaml_str(
            datetime.datetime.now(datetime.timezone.utc)
            .strftime("%Y-%m-%dT%H:%M:%SZ")
        ),
        "users:",
    ]
    for login in users:
        rec = user_records[login]
        lines.append("  " + login + ":")
        for key in ("login", "name", "bio", "html_url", "avatar"):
            lines.append("    %s: %s" % (key, yaml_str(rec[key])))
        for key in ("public_repos", "followers", "total_stars"):
            lines.append("    %s: %d" % (key, rec[key]))

    lines.append("repos:")
    for full_name in wanted_repos:
        repo = repo_records.get(full_name)
        if repo is None:
            continue
        language = repo.get("language") or ""
        lines.append("  " + yaml_str(full_name) + ":")
        lines.append("    full_name: " + yaml_str(repo["full_name"]))
        lines.append("    name: " + yaml_str(repo["name"]))
        lines.append("    owner: " + yaml_str(repo["owner"]["login"]))
        lines.append("    description: " + yaml_str(repo.get("description") or ""))
        lines.append("    html_url: " + yaml_str(repo["html_url"]))
        lines.append("    language: " + yaml_str(language))
        lines.append("    language_color: " + yaml_str(
            LANGUAGE_COLORS.get(language, FALLBACK_COLOR) if language else ""))
        lines.append("    stars: %d" % repo.get("stargazers_count", 0))
        lines.append("    forks: %d" % repo.get("forks_count", 0))
        lines.append("    archived: %s"
                     % ("true" if repo.get("archived") else "false"))

    with open(OUTPUT_YML, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")

    print("wrote %s (%d users, %d/%d repos)"
          % (os.path.relpath(OUTPUT_YML, REPO_ROOT), len(users),
             len(wanted_repos) - len(missing), len(wanted_repos)))
    if missing:
        print("missing: " + ", ".join(missing), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except urllib.error.HTTPError as exc:
        detail = ""
        if exc.code == 403:
            detail = "  (rate limited? set GITHUB_TOKEN)"
        sys.exit("GitHub API error: HTTP %s%s" % (exc.code, detail))
    except urllib.error.URLError as exc:
        sys.exit("could not reach the GitHub API: %s" % exc.reason)
