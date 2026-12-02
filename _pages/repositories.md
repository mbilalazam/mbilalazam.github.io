---
layout: page
permalink: /repositories/
title: Repositories
description: Research code, analysis tooling and machine-learning projects from my two GitHub accounts.
nav: true
nav_order: 4

_styles: >
  .category-heading {
    color: var(--global-theme-color);
    font-weight: 700;
    border-bottom: 2px solid var(--global-theme-color);
    padding-bottom: 0.3rem;
    margin-top: 3rem;
    margin-bottom: 0.4rem;
    text-align: left;
  }
  .category-heading:first-of-type {
    margin-top: 1.5rem;
  }
  .category-blurb {
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }

  /* Cards are rendered from _data/github.yml (see bin/fetch_github_data.py)
     rather than embedded as images from a third-party service. */
  .gh-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem;
    margin-bottom: 0.5rem;
  }
  .gh-card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 1rem 1.1rem;
    border: 1px solid var(--global-divider-color);
    border-radius: 8px;
    background-color: var(--global-card-bg-color);
    color: var(--global-text-color);
    text-decoration: none;
    transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
  }
  .gh-card:hover {
    border-color: var(--global-theme-color);
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    text-decoration: none;
  }
  .gh-card-head {
    display: flex;
    align-items: baseline;
    gap: 0.45rem;
    min-width: 0;
  }
  .gh-card-head > i {
    color: var(--global-text-color-light);
    flex-shrink: 0;
  }
  .gh-card-name {
    color: var(--global-theme-color);
    font-weight: 600;
    word-break: break-word;
  }
  .gh-card-owner {
    color: var(--global-text-color-light);
    font-weight: 400;
  }
  .gh-card-badge {
    margin-left: auto;
    flex-shrink: 0;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--global-text-color-light);
    border: 1px solid var(--global-divider-color);
    border-radius: 999px;
    padding: 0.05rem 0.45rem;
  }
  .gh-card-desc {
    font-size: 0.85rem;
    line-height: 1.45;
    color: var(--global-text-color-light);
    flex-grow: 1;
  }
  .gh-card-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    font-size: 0.8rem;
    color: var(--global-text-color-light);
  }
  .gh-card-stat {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    white-space: nowrap;
  }
  .gh-card-dot {
    display: inline-block;
    width: 0.65rem;
    height: 0.65rem;
    border-radius: 50%;
  }
  .gh-user-head {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .gh-user-avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  .gh-user-names {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }
  .gh-user-login {
    font-size: 0.8rem;
    color: var(--global-text-color-light);
  }
  .gh-stale {
    font-size: 0.75rem;
    color: var(--global-text-color-light);
    margin-top: 2rem;
  }
---

{% if site.data.repositories.github_users %}

<h2 class="category-heading">GitHub Profiles</h2>
<p class="category-blurb text-muted">
  <a href="https://github.com/mbilalazam">mbilalazam</a> holds my academic and
  DUNE physics work; <a href="https://github.com/teckyonAI">teckyonAI</a> holds
  AI/ML and engineering projects.
</p>

<div class="gh-grid">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

{% endif %}

{% if site.data.repositories.repo_groups %}
{% for group in site.data.repositories.repo_groups %}

<h2 class="category-heading">{{ group.name }}</h2>
{% if group.blurb %}
<p class="category-blurb text-muted">{{ group.blurb }}</p>
{% endif %}

<div class="gh-grid">
  {% for repo in group.repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>

{% endfor %}
{% endif %}

{% if site.data.github.fetched_at %}
<p class="gh-stale">
  Stars, forks and descriptions last synced from the GitHub API on
  {{ site.data.github.fetched_at | date: '%B %-d, %Y' }}.
</p>
{% endif %}
