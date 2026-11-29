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
    margin-bottom: 0.75rem;
  }
  .profile-note {
    font-size: 0.9rem;
    margin-bottom: 0.75rem;
  }
---

{% if site.data.repositories.github_users %}

<h2 class="category-heading">GitHub Profiles</h2>
<p class="category-blurb text-muted">
  <a href="https://github.com/mbilalazam">mbilalazam</a> holds my academic and
  DUNE physics work; <a href="https://github.com/teckyonAI">teckyonAI</a> holds
  AI/ML and engineering projects.
</p>

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for user in site.data.repositories.github_users %}
    {% include repository/repo_user.liquid username=user %}
  {% endfor %}
</div>

{% if site.repo_trophies.enabled %}
{% for user in site.data.repositories.github_users %}
{% if site.data.repositories.github_users.size > 1 %}
  <h4>{{ user }}</h4>
{% endif %}
  <div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
    {% include repository/repo_trophies.liquid username=user %}
  </div>
{% endfor %}
{% endif %}
{% endif %}

{% if site.data.repositories.repo_groups %}
{% for group in site.data.repositories.repo_groups %}

<h2 class="category-heading">{{ group.name }}</h2>
{% if group.blurb %}
<p class="category-blurb text-muted">{{ group.blurb }}</p>
{% endif %}

<div class="repositories d-flex flex-wrap flex-md-row flex-column justify-content-between align-items-center">
  {% for repo in group.repos %}
    {% include repository/repo.liquid repository=repo %}
  {% endfor %}
</div>

{% endfor %}
{% endif %}
