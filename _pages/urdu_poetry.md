---
layout: default
permalink: /urdu/poetry/
title: اردو شاعری
nav: false
urdu: true
---

<div class="post urdu-page" dir="rtl" style="text-align: right;">
  <div class="header-bar" style="text-align: center; direction: rtl;">
    <h1 style="font-family: 'Jameel Noori Nastaleeq', serif; font-size: 3em; color: var(--global-theme-color);">
      {{ page.title }}
    </h1>
  </div>

  {%- comment -%}
    The poems are grouped by form into one column each, instead of the
    single 69-entry list this page used to be. Oldest first, so the
    numbering in each column is stable as poems are added.

    The form is read from the `form` key in each poem's front matter,
    which also decides its URL (/urdu/poetry/ghazal/..., /nazm/..., and
    /hamd/... and /naat/... once there are any).
  {%- endcomment -%}
  {%- assign poems = site.urdu_poetry | sort: 'date' -%}
  {%- comment -%}
    Two `where` passes joined with `concat` rather than one `where_exp`
    with an `or`: `where` is guaranteed to return an array even when
    nothing matches, which is the case that has to keep working, since
    there are no hamd or naat on the site yet.
  {%- endcomment -%}
  {%- assign hamd = poems | where: 'form', 'hamd' -%}
  {%- assign naat = poems | where: 'form', 'naat' -%}
  {%- assign hamd_naat = hamd | concat: naat | sort: 'date' -%}
  {%- comment -%}
    Anything marked sort_last drops to the foot of the column whatever
    its date -- متفرق نعتیہ اشعار, a gathering of odd couplets, which
    belongs after the complete poems.
  {%- endcomment -%}
  {%- assign hn_last = hamd_naat | where: 'sort_last', true -%}
  {%- assign hn_rest = hamd_naat | where_exp: 'p', 'p.sort_last != true' -%}
  {%- assign hamd_naat = hn_rest | concat: hn_last -%}
  {%- assign nazmein = poems | where: 'form', 'nazm' -%}
  {%- assign ghazlein = poems | where: 'form', 'ghazal' -%}

  <div class="poetry-columns">
    {% include urdu-poetry-column.liquid heading="حمد و نعت" poems=hamd_naat empty="ابھی تک کوئی حمد یا نعت شامل نہیں کی گئی۔" full=true %}
    {% include urdu-poetry-column.liquid heading="نظمیں" poems=nazmein empty="ابھی تک کوئی نظم شامل نہیں کی گئی۔" %}
    {% include urdu-poetry-column.liquid heading="غزلیں" poems=ghazlein empty="ابھی تک کوئی غزل شامل نہیں کی گئی۔" %}
  </div>

  {%- if poems.size == 0 -%}
    <p>ابھی تک کوئی شاعری شامل نہیں کی گئی۔</p>
  {%- endif -%}
</div>
