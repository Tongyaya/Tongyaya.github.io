---
layout: home
view: research
title: 研究成果
title_en: Publications
icon: fas fa-scroll
permalink: /papers/
order: 1
---
<section class="leaf-content research" data-leaf="research" lang="en">
  <h2>Research</h2>
  <div class="paper-tabs" role="group" aria-label="Research output" hidden>
    <button type="button" data-set="published" aria-controls="published" aria-pressed="true">Publications <small>{{ site.data.papers.published | size }}</small></button>
    <button type="button" data-set="working" aria-controls="working" aria-pressed="false">Working Papers &amp; Manuscripts <small>{{ site.data.papers.working | size }}</small></button>
  </div>
  <section id="published" data-collection="published">
    <h3 class="collection-title">Publications</h3>
    {% for paper in site.data.papers.published %}
    <article class="publication">
      <time>{{ paper.year }}</time>
      <div class="publication-main">
        <h3>{{ paper.title | escape }}</h3>
        {% include faculty-authors.html %}
        <div class="publication-meta"><em>{{ paper.journal | escape }}</em>, {{ paper.details | escape }}{% include faculty-links.html %}</div>
      </div>
    </article>
    {% endfor %}
  </section>
  <section id="working" data-collection="working">
    <h3 class="collection-title">Working Papers &amp; Manuscripts</h3>
    {% for paper in site.data.papers.working %}
    <article class="publication">
      <h3>{{ paper.title | escape }}</h3>
      {% include faculty-authors.html %}
      <div class="publication-meta">{{ paper.status | escape }}{% if paper.journal %} at <em>{{ paper.journal | escape }}</em>{% endif %}{% include faculty-links.html %}</div>
    </article>
    {% endfor %}
  </section>
  <p class="legend"><span>† Equal contribution</span><span>* Corresponding author</span></p>
</section>
