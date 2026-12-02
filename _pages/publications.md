---
layout: page
permalink: /publications/
title: Publications
description: Journal papers, internal technical notes, and collaboration publications.
nav: true
nav_order: 2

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
    margin-bottom: 0.5rem;
  }
  .publications h2.bibliography {
    margin-top: 1.2rem;
  }
---

<!-- _pages/publications.md -->

{% include bib_search.liquid %}

<!-- InspireHEP Citation Summary -->

{% assign inspire = site.data.inspirehep %}

<div class="card shadow-sm my-4 mx-auto" style="max-width: 420px;">
  <div class="card-body text-center">
    <h3 class="card-title mb-3">InspireHEP Citation Summary</h3>

    <div class="row">
      <div class="col-4">
        <p class="display-6 fw-bold text-primary mb-0">{{ inspire.papers }}</p>
        <p class="text-muted small">arXiv Papers</p>
      </div>
      <div class="col-4">
        <p class="display-6 fw-bold text-primary mb-0">{{ inspire.citations }}</p>
        <p class="text-muted small">Citations</p>
      </div>
      <div class="col-4">
        <p class="display-6 fw-bold text-primary mb-0">{{ inspire.hindex }}</p>
        <p class="text-muted small">h-index</p>
      </div>
    </div>

    <p class="mt-3 mb-0">
      <a href="https://inspirehep.net/authors/2047024" target="_blank">
        View on InspireHEP →
      </a>
    </p>
    <p class="text-muted small mb-0">Updated {{ inspire.updated }}</p>

  </div>
</div>

<!-- ---------- Section 1: Limited-author papers ---------- -->

<h2 class="category-heading">Limited-Author Papers</h2>
<p class="category-blurb text-muted">
  Peer-reviewed papers written with a small set of named authors.
</p>

<div class="publications">
{% bibliography --query @*[category=limited] %}
</div>

<!-- ---------- Section 2: Technical notes ---------- -->

<h2 class="category-heading">DUNE Technical Notes</h2>
<p class="category-blurb text-muted">
  Internal collaboration notes documenting analysis methods, validation studies, and
  systematic uncertainties.
</p>

<div class="publications">
{% bibliography --query @*[category=technote] %}
</div>

<!-- ---------- Section 3: Collaboration publications ---------- -->

<h2 class="category-heading">DUNE Collaboration Publications</h2>
<p class="category-blurb text-muted">
  Peer-reviewed publications authored by the full DUNE Collaboration.
</p>

<div class="publications">
{% bibliography --query @*[category=collaboration] %}
</div>
