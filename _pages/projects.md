---
layout: page
title: Projects
permalink: /projects/
nav: true
nav_order: 3

# Grouping and headings live in _data/project_groups.yml, the way
# _data/repositories.yml drives /repositories/. The al-folio defaults
# (display_categories, horizontal, enable_project_categories) are not used
# here: every project carried category "work", so the headings said nothing,
# and "fun" rendered as a heading with no projects under it.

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

  /* One full-width row per project. A grid rather than a card deck, so a
     group of one does not sit in a three-wide row with two empty cells. */
  .pj-row {
    display: grid;
    grid-template-columns: 96px 1fr;
    gap: 1rem;
    align-items: start;
    padding: 1rem 0;
    border-bottom: 1px solid var(--global-divider-color);
    color: var(--global-text-color);
    text-decoration: none;
  }
  .pj-row:hover {
    text-decoration: none;
  }
  .pj-row:hover .pj-row-title {
    color: var(--global-theme-color);
  }
  .pj-row img {
    width: 96px;
    height: 96px;
    object-fit: cover;
    border-radius: 6px;
  }
  .pj-row-body {
    display: block;
    min-width: 0;
  }
  .pj-row-title {
    display: block;
    font-size: 1.05rem;
    font-weight: 600;
    line-height: 1.35;
  }
  .pj-row-desc {
    display: block;
    font-size: 0.85rem;
    line-height: 1.5;
    margin-top: 0.3rem;
    color: var(--global-text-color-light);
  }
---

{% comment %}
Each row is emitted on a single line on purpose. Spread over several lines,
kramdown closes the <a> at the first block-level child and leaves a stray
</a> in the output.
{% endcomment %}
{%- assign grouped = '' | split: '' -%}
{%- for group in site.data.project_groups.groups -%}
  {%- assign grouped = grouped | concat: group.slugs -%}
{%- endfor -%}
{%- assign leftovers = '' | split: '' -%}
{%- for project in site.projects -%}
  {%- unless grouped contains project.slug -%}
    {%- assign one = project.slug | split: '|' -%}
    {%- assign leftovers = leftovers | concat: one -%}
  {%- endunless -%}
{%- endfor -%}

{% for group in site.data.project_groups.groups %}
<h2 class="category-heading">{{ group.name }}</h2>
{% if group.blurb %}<p class="category-blurb text-muted">{{ group.blurb }}</p>{% endif %}
<div class="pj-list">{% for s in group.slugs %}{% assign project = site.projects | where: 'slug', s | first %}{% if project %}<a class="pj-row" href="{{ project.url | relative_url }}"><img src="{{ project.img | relative_url }}" alt="{{ project.title }}"><span class="pj-row-body"><span class="pj-row-title">{{ project.title }}</span><span class="pj-row-desc">{{ project.description }}</span></span></a>{% endif %}{% endfor %}</div>
{% endfor %}

{%- comment -%}
Safety net: a project whose slug is missing from _data/project_groups.yml
would otherwise never appear on this page at all. It shows up here instead,
which is the signal to file it into a real group.
{%- endcomment -%}
{% if leftovers.size > 0 %}
<h2 class="category-heading">Other</h2>
<div class="pj-list">{% for s in leftovers %}{% assign project = site.projects | where: 'slug', s | first %}<a class="pj-row" href="{{ project.url | relative_url }}"><img src="{{ project.img | relative_url }}" alt="{{ project.title }}"><span class="pj-row-body"><span class="pj-row-title">{{ project.title }}</span><span class="pj-row-desc">{{ project.description }}</span></span></a>{% endfor %}</div>
{% endif %}
