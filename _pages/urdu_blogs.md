---
layout: default
permalink: /urdu/blogs/
title: اردو بلاگ
nav: false
urdu: true
---

<div class="post urdu-page" dir="rtl" style="text-align: right;">
  <div class="header-bar" style="text-align: center; direction: rtl;">
    <h1 style="font-family: 'Jameel Noori Nastaleeq', serif; font-size: 3em; color: var(--global-theme-color);">
      {{ page.title }}
    </h1>
  </div>

  {%- assign urdu_docs = site.urdu_posts | sort: 'date' | reverse -%}

  {%- comment %} FEATURED (only Urdu posts with featured: true) {%- endcomment -%}
  {%- assign featured_posts = urdu_docs | where: 'featured', true -%}
  {%- if featured_posts.size > 0 -%}
    <br>
    <div class="container featured-posts">
      {%- assign is_even = featured_posts.size | modulo: 2 -%}
      <div class="row row-cols-{% if featured_posts.size <= 2 or is_even == 0 %}2{% else %}3{% endif %}">
        {%- for post in featured_posts -%}
          <div class="col mb-4">
            <a href="{{ post.url | relative_url }}">
              <div class="card hoverable" style="direction: rtl; text-align: right;">
                <div class="row g-0">
                  <div class="col-md-12">
                    <div class="card-body">
                      <div class="float-left"><i class="fa-solid fa-thumbtack fa-xs"></i></div>
                      <h3 class="card-title" style="font-family: 'Jameel Noori Nastaleeq', serif;">
                        {{ post.title }}
                      </h3>
                      {% if post.description %}
                        <p class="card-text" style="font-family: 'Jameel Noori Nastaleeq', serif;">
                          {{ post.description }}
                        </p>
                      {% endif %}
                      {% assign read_time = post.content | number_of_words | divided_by: 180 | plus: 1 %}
                      <p class="post-meta">
                        {{ read_time }} منٹ پڑھنے کا وقت &nbsp; &middot; &nbsp;
                        <i class="fa-solid fa-calendar fa-sm"></i> {% include urdu-date.liquid date=post.date %}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </div>
        {%- endfor -%}
      </div>
    </div>
    <hr>
  {%- endif -%}

  {%- comment -%}
    The posts are grouped under the sections in _data/urdu_categories.yml
    rather than run together in one list. Each post carries exactly one
    `category`, so it appears in exactly one section and the page reads
    as a table of contents. Anything without a recognised category falls
    into a last section rather than disappearing.
  {%- endcomment -%}
  {%- assign shown = "" | split: "" -%}
  {%- for section in site.data.urdu_categories -%}
    {%- assign group = urdu_docs | where: "category", section.key -%}
    {%- if group.size > 0 -%}
      {%- assign shown = shown | concat: group -%}
      <h2 class="urdu-blog-section" lang="ur" dir="rtl">{{ section.label }}</h2>
      {% include urdu-blog-list.liquid posts=group %}
    {%- endif -%}
  {%- endfor -%}

  {%- assign rest = "" | split: "" -%}
  {%- for post in urdu_docs -%}
    {%- unless shown contains post -%}{%- assign one = "" | split: "" | push: post -%}
      {%- assign rest = rest | concat: one -%}{%- endunless -%}
  {%- endfor -%}
  {%- if rest.size > 0 -%}
    <h2 class="urdu-blog-section" lang="ur" dir="rtl">متفرق</h2>
    {% include urdu-blog-list.liquid posts=rest %}
  {%- endif -%}

  {%- if urdu_docs.size == 0 -%}
    <p>ابھی تک کوئی اردو بلاگ پوسٹ نہیں ہے۔</p>
  {%- endif -%}
</div>
