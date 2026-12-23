---
layout: page
permalink: /cv/
title: CV
description: Education, current work, skills, funding and outreach.
nav: true
nav_order: 5

# The link row below is styled in _styles rather than with the
# .container-links / .btncv classes from _sass/_cv.scss, for two reasons:
# .container-links has no layout rule at all, so its block-level children
# stacked one per line; and main.css is served with a constant cache-buster
# (?d41d8cd98f00b204e9800998ecf8427e is the md5 of an empty string, because
# bust_file_cache cannot read assets/css/main.css -- it is generated from
# main.scss and does not exist in source), so a returning visitor can be
# served a main.css from any earlier build. An inline style block, which
# purgecss also leaves alone, has neither problem.
#
# Hand-written rather than rendered from assets/json/resume.json: this page is a
# one-screen summary now, and sends readers to /publications/, /teaching/ and the
# PDF for the complete record. assets/json/resume.json and _data/cv.yml are no
# longer rendered by anything.
_styles: >
  .cv-rows {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 0.5rem 1.25rem;
    margin-bottom: 0;
  }
  .cv-rows > dt {
    font-weight: 600;
    white-space: nowrap;
  }
  .cv-rows > dd {
    margin: 0;
    font-weight: 300;
  }
  .cv-rows.cv-rows-dated {
    grid-template-columns: 8.75rem 1fr;
  }
  @media (max-width: 576px) {
    .cv-rows,
    .cv-rows.cv-rows-dated {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .cv-rows > dt {
      margin-top: 0.75rem;
    }
    .cv-rows > dt:first-child {
      margin-top: 0;
    }
    .cv-rows > dd {
      margin-bottom: 0;
    }
  }
  .cv-links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }
  .cv-links > a {
    color: var(--global-text-color);
    border: 1px solid var(--global-text-color);
    border-radius: 0.125rem;
    padding: 0.3rem 0.9rem;
    font-size: 0.7rem;
    font-weight: 400;
    line-height: 1.2;
    text-align: center;
    text-decoration: none;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .cv-links > a:hover,
  .cv-links > a:focus {
    color: var(--global-theme-color);
    border-color: var(--global-theme-color);
    text-decoration: none;
  }
  .cv-note {
    font-size: 0.8rem;
    color: var(--global-text-color-light);
    margin-top: 0.9rem;
    margin-bottom: 0;
  }
  .cv-lead {
    font-weight: 300;
  }
---

<div class="cv">

  <!-- Profile -->
  <div class="card mt-3 p-3">
    <p class="cv-lead mb-3">
      I'm a Ph.D. candidate in physics at the
      <a href="https://www.iit.edu/">Illinois Institute of Technology</a> and a graduate research
      assistant at <a href="https://www.anl.gov/">Argonne National Laboratory</a>, where I've worked
      with the <a href="https://www.dunescience.org/">DUNE</a> collaboration since 2022. Most of my
      time goes to the 2×2 demonstrator — the prototype of DUNE's liquid argon near detector — and to
      <a href="https://github.com/DeepLearnPhysics/spine">SPINE</a>, the machine-learning
      reconstruction chain we run on both simulation and detector data. I have taught physics at
      undergraduate and graduate level since 2013.
    </p>
    <dl class="cv-rows">
      <dt>Position</dt>
      <dd>Graduate Research Assistant, High Energy Physics Division</dd>
      <dt>Location</dt>
      <dd>Argonne National Laboratory, Lemont, IL 60439, United States</dd>
      <dt>Email</dt>
      <dd><a href="mailto:mazam3@hawk.illinoistech.edu">mazam3@hawk.illinoistech.edu</a></dd>
      <dt>Languages</dt>
      <dd>Punjabi (mother tongue) · Urdu (native) · English (fluent)</dd>
    </dl>
    <div class="cv-links">
      <a href="/assets/pdf/bilal_cv.pdf" target="_blank">Full CV (PDF)</a>
      <a href="https://orcid.org/0000-0002-0272-8287" target="_blank">ORCID</a>
      <a href="https://inspirehep.net/authors/2047024/" target="_blank">INSPIRE-HEP</a>
      <a href="https://scholar.google.com/citations?user=WfHM6RIAAAAJ&hl=en" target="_blank">Google Scholar</a>
      <a href="https://www.anl.gov/profile/muhammad-bilal-azam" target="_blank">Argonne Profile</a>
      <a href="https://www.linkedin.com/in/muhammad-bilal-azam-8844ab137/" target="_blank">LinkedIn</a>
      <a href="https://github.com/mbilalazam" target="_blank">GitHub</a>
      <a href="https://github.com/teckyonAI" target="_blank">Teckyon AI</a>
    </div>
    <p class="cv-note">PDF last updated September 2026.</p>
  </div>

  <!-- Education -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Education</h3>
    <dl class="cv-rows cv-rows-dated">
      <dt><span class="badge-toc">2021 – present</span></dt>
      <dd>
        Ph.D., Physics — <a href="https://www.iit.edu/">Illinois Institute of Technology</a>, Chicago<br>
        <span class="cv-note" style="margin-top: 0">Supervisor: <a href="https://inspirehep.net/authors/1023592">Prof. Dr. Zelimir Djurcic</a></span>
      </dd>
      <dt><span class="badge-toc">2017 – 2019</span></dt>
      <dd>
        M.S., Physics — <a href="https://lums.edu.pk/">Lahore University of Management Sciences</a>, Lahore<br>
        <span class="cv-note" style="margin-top: 0">Thesis: <i>Dark Energy in Causal Set Theory</i> · Supervisor: <a href="https://scholar.google.com/citations?user=oJOFZhcAAAAJ&amp;hl=en">Prof. Dr. Maqbool Ahmed</a></span>
      </dd>
      <dt><span class="badge-toc">2013 – 2015</span></dt>
      <dd>M.Sc., Physics — Bahauddin Zakariya University, Multan</dd>
      <dt><span class="badge-toc">2011 – 2013</span></dt>
      <dd>B.Sc., Mathematics and Physics — Bahauddin Zakariya University, Multan</dd>
    </dl>
  </div>

  <!-- Current work -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Current Work</h3>
    <p class="cv-lead mb-2">
      I work on the DUNE near detector liquid argon prototype — the 2×2 demonstrator — at Argonne.
    </p>
    <ul class="items mb-0">
      <li><span class="item"><b>Multiplicity analysis.</b> Charged-particle multiplicities in neutrino
        interactions recorded by the 2×2, unfolded back to the true distributions and compared against
        generator predictions.</span></li>
      <li><span class="item"><b>Systematic uncertainties.</b> Neutrino interaction modelling with
        <a href="https://github.com/luketpickering/nusystematics">nusystematics</a>, and hadronic
        secondary interactions estimated with
        <a href="https://arxiv.org/abs/2105.01744">Geant4Reweight</a>.</span></li>
      <li><span class="item"><b>Machine-learning reconstruction.</b> Event selection, and how
        <a href="https://github.com/DeepLearnPhysics/spine">SPINE</a>'s hyperparameters change the way
        it builds electromagnetic showers, studied on HPC.</span></li>
    </ul>
  </div>

  <!-- Skills -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Skills</h3>
    <dl class="cv-rows">
      <dt>Computing</dt>
      <dd>C · C++ · Python · Julia · ROOT · Bash · Git · LaTeX</dd>
      <dt>Machine learning</dt>
      <dd>PyTorch · TensorFlow · CUDA · deep learning · neural networks · hyperparameter optimization · HPC workflows</dd>
      <dt>Physics and analysis</dt>
      <dd>
        Neutrino–argon interaction analysis · charged-particle multiplicity measurements · unfolding and
        detector-response correction · interaction-model and secondary-interaction systematics ·
        LArTPC event reconstruction · neutrino event generator comparison · photon detection
        calibration · cosmology and causal set theory
      </dd>
    </dl>
  </div>

  <!-- Certifications -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Certifications</h3>
    <dl class="cv-rows cv-rows-dated">
      <dt><span class="badge-toc">2024</span></dt>
      <dd>
        <a href="https://openbadgefactory.com/v1/assertion/f2cc7ba7186aa3c54c5c59ceff29b3561bacc11f">AI for Science on Supercomputers: Advanced</a> &mdash; Argonne National Laboratory<br>
        <span class="cv-note" style="margin-top: 0">Eight-session AI-driven science training programme at the Argonne Leadership Computing Facility</span>
      </dd>
    </dl>
  </div>

  <!-- Media -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Media</h3>
    <dl class="cv-rows cv-rows-dated">
      <dt><span class="badge-toc">July 2026</span></dt>
      <dd>
        <a href="https://www.facebook.com/reel/3374058389418623">Why do we spend our lives chasing particles we can&rsquo;t even see?</a><br>
        <span class="cv-note" style="margin-top: 0">Video interview for the #Neutrino70 series on <a href="https://www.facebook.com/Fermilab/reels/">Fermilab</a>&rsquo;s social media</span>
      </dd>
      <dt><span class="badge-toc">July 2025</span></dt>
      <dd>
        <a href="https://www.instagram.com/p/DMP_b2VOVO2/?img_index=2">Talk on the DUNE near detector prototype at New Perspectives</a><br>
        <span class="cv-note" style="margin-top: 0">Featured by <a href="https://www.instagram.com/dunescience/">@dunescience</a> on Instagram</span>
      </dd>
    </dl>
  </div>

  <!-- Service and outreach -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Service and Outreach</h3>
    <dl class="cv-rows cv-rows-dated">
      <dt><span class="badge-toc">2023 &ndash; 2026</span></dt>
      <dd>
        <a href="https://www.imsa.edu/">Illinois Mathematics and Science Academy</a> interns programme, Argonne National Laboratory, every autumn<br>
        <span class="cv-note" style="margin-top: 0">Assistant to <a href="https://inspirehep.net/authors/1023592">Prof. Dr. Zelimir Djurcic</a></span>
      </dd>
      <dt><span class="badge-toc">2022</span></dt>
      <dd>Check-in judge, Regional Bridge Building Contest, Chicago</dd>
    </dl>
    <p class="cv-note">
      Member of the <a href="https://www.aps.org/">American Physical Society</a> since 2023, and a life member of the
      <a href="https://khwarizmi.org/">Khwarizmi Science Society</a>, Lahore, since 2021.
    </p>
  </div>

  <!-- Elsewhere on this site -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">More on This Site</h3>
    <dl class="cv-rows">
      <dt><a href="/publications/">Publications</a></dt>
      <dd>Journal papers, DUNE collaboration publications and internal technical notes, with citation counts</dd>
      <dt><a href="/teaching/">Teaching</a></dt>
      <dd>
        Courses, labs and short schools I have taught since 2013 — at
        <a href="https://www.iit.edu/">Illinois Tech</a>,
        <a href="https://lums.edu.pk/">LUMS</a>,
        the <a href="https://uosahiwal.edu.pk/">University of Sahiwal</a>,
        <a href="https://www.nu.edu.pk/">FAST</a>, and the
        <a href="/projects/machine-learning-for-physicists/">Riazuddin Memorial School</a> in Faisalabad
      </dd>
      <dt><a href="/projects/">Projects</a></dt>
      <dd>Write-ups and code from my research and teaching</dd>
      <dt><a href="/repositories/">Repositories</a></dt>
      <dd>Analysis tooling and machine-learning code from both of my GitHub accounts</dd>
      <dt><a href="/blog/">Writing</a></dt>
      <dd>Essays in English, and <a href="/urdu/blogs/">prose</a> and <a href="/urdu/poetry/">poetry</a> in Urdu</dd>
    </dl>
  </div>

  <!-- Funding and honours -->
  <div class="card mt-3 p-3">
    <h3 class="card-title font-weight-medium">Funding and Honours</h3>
    <dl class="cv-rows cv-rows-dated">
      <dt><span class="badge-toc">2025 – 2027</span></dt>
      <dd>
        DOE Grant for Graduate Research — Experimental and Theoretical Particle Physics at Illinois Institute of Technology<br>
        <span class="cv-note" style="margin-top: 0">Award DE-SC0008347 · Principal investigator: Prof. Bryce Littlejohn</span>
      </dd>
      <dt><span class="badge-toc">2023 – 2025</span></dt>
      <dd>
        DOE Grant for Graduate Research — Participation in Intensity Frontier Neutrino Physics, Illinois Institute of Technology<br>
        <span class="cv-note" style="margin-top: 0">Award DE-SC0019264 · Principal investigator: Prof. Pavel Snopok</span>
      </dd>
      <dt><span class="badge-toc">2023</span></dt>
      <dd>DOE–INFN Summer Exchange Programme — Laboratori Nazionali del Sud, Catania, Italy</dd>
    </dl>
    <p class="cv-note">
      Talks, further awards, schools, conference papers and editorial work are listed in the
      <a href="/assets/pdf/bilal_cv.pdf">PDF</a>.
    </p>
  </div>

</div>
