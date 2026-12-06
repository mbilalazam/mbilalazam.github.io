---
layout: page
title: "When Spacetime Becomes Countable: Causal Sets and the Fluctuating Lambda"
description: A model in which spacetime is discrete and the cosmological constant fluctuates rather than staying fixed.
img: assets/img/project_cst_fluctuating_lambda/causal_set_cover.png
importance: 2
category: work
related_publications: false
---

## From Continuum to Countable Spacetime

General relativity describes gravity as the curvature of spacetime, and it has held up for over a century. The trouble shows up at the smallest scales, where quantum mechanics applies and a continuous geometry stops making sense.

Causal set theory takes the other option. Spacetime is not smooth but discrete, built from elementary elements connected only by the relation of cause and effect. Geometry, distance and curvature are not put in by hand. They emerge from the order of those elements and from how many of them there are.

> "Geometry = Order + Number." *(Rafael Sorkin)*

Causality replaces coordinates, and the continuum becomes something you can count.

---

## Einstein's Cosmological Constant

The other half of this story is a term that has been in and out of cosmology for a century. Einstein added the cosmological constant $\Lambda$ in 1917 for a specific and, as it turned out, mistaken purpose. He wanted a static universe, gravity on its own would have made it collapse, and $\Lambda$ supplied the repulsion that held the balance.

A decade later Hubble found that the universe is expanding. The unmodified equations had allowed for that all along, so Einstein dropped the term and reportedly called it his greatest blunder.

It came back anyway. The expansion of the universe is accelerating, driven by something that behaves exactly like the term he discarded. Why that something is as small as it is, and not zero, is the question causal set theory has an answer for.

<div class="row justify-content-sm-center">
  <div class="col-sm-10 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_cst_fluctuating_lambda/ch_04_einstein_lambda_blackboard_vintage.png"
       title="Einstein at a blackboard, with the cosmological constant term highlighted in his field equations"
       alt="Illustration of Einstein at a blackboard writing his field equations, with the cosmological constant term highlighted"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Einstein introducing the cosmological constant into his field equations.
<span style="font-size: 0.9em; color: gray;">(Conceptual illustration generated with Gemini)</span>
</div>

---

## Counting the Universe

That answer begins with counting. If a region of spacetime holds a finite number of elements, counting them gives its volume. In causal set cosmology these elements are called satoms, and the volume of the universe is simply how many of them it contains.

An expanding universe therefore accumulates satoms as time passes. But quantum mechanics does not let conjugate quantities be sharp at the same time, and in causal set theory the volume and the cosmological constant $\Lambda$ form exactly such a pair:

$$
\Delta \Lambda \, \Delta \mathcal{V} \sim 1
$$

So if the volume fluctuates, $\Lambda$ has to fluctuate with it, and $\Lambda$ is the quantity that drives cosmic acceleration. Rather than sitting at a fixed value it varies around zero, with a magnitude that falls as the universe grows. What comes out is a dark energy density that is tiny but not zero, of roughly the observed size, with nothing tuned by hand.

---

## Keeping Lorentz Invariance

A discrete spacetime invites an immediate objection. Build it from a regular lattice and you single out directions and frames, which is exactly what relativity forbids.

Causal set theory gets around this by placing the points at random, through a Poisson sprinkling that favours no direction and no frame. Boost or rotate the result and the distribution is statistically unchanged. The theory is random at the smallest scales and smooth and symmetric at large ones.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_cst_fluctuating_lambda/ch_04_lorentz_boost.jpg"
       title="Poisson sprinkling before and after a Lorentz boost, showing the distribution is statistically unchanged"
       alt="Scatter of randomly sprinkled points before and after a Lorentz boost, showing the distribution is statistically unchanged"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Poisson sprinkling, illustrating how causal set theory keeps Lorentz invariance.
<span style="font-size: 0.9em; color: gray;">Image credit: <a href="https://mathweb.ucsd.edu/~drideout/" target="_blank">David Rideout</a></span>
</div>

---

## The Fluctuating Λ

With the sprinkling in place, the size of the fluctuation follows from the count. As the universe grows and the number of satoms $N$ increases, the uncertainty in $\Lambda$ falls:

$$
\Delta \Lambda \sim \frac{1}{\sqrt{N}}
$$

Early on, when $N$ was small, the fluctuations were large and $\Lambda$ was a jittery field with a strong effect on cosmic dynamics. As the universe expanded they settled, leaving the small residual acceleration now called dark energy.

Numerical simulations, following Sorkin, Ahmed and collaborators, show that this fluctuating $\Lambda$ tracks whichever energy density dominates at the time, radiation early on and matter later, staying the same order of magnitude throughout. That is what makes the model worth taking seriously: the fine-tuning and coincidence problems of dark energy do not arise, because $\Lambda$ was never independent of the rest of the contents.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_cst_fluctuating_lambda/ch_04_flat_lambda_paper_01.jpg"
       title="Evolution of the energy densities for alpha = 0.01"
       alt="Plot of radiation, matter and fluctuating dark-energy densities against time, staying comparable in magnitude"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Evolution of the energy densities of the different components, with the fluctuating cosmological constant tracking matter and radiation.
<span style="font-size: 0.9em; color: gray;">Image credit: <a href="https://journals.aps.org/prd/pdf/10.1103/PhysRevD.69.103523" target="_blank">Ahmed et&nbsp;al.&nbsp;(2004)</a></span>
</div>

---

## The Closed Universe

Close the universe and the behaviour gets more intricate. Simulations show $\Lambda$ oscillating around zero with a slight preference for positive values, which is enough to drive an expansion consistent with what we observe. The universe neither sits still nor repeats itself.

In that picture dark energy is not an ingredient added to the universe. It is a statistical consequence of spacetime being discrete.

---

## What This Means for Quantum Gravity

Causal set theory does more than adjust general relativity. It changes what spacetime is taken to be, with order in place of geometry and discreteness in place of continuity, and the smoothness we observe becomes an artefact of looking at large scales.

On that view $\Lambda$ is not an external constant waiting to be explained. It is what you get by adding up a very large number of microscopic events.

---

## The Full Report

The complete treatment is in [the technical report (PDF)](https://github.com/mbilalazam/mbilalazam.github.io/blob/main/assets/pdf/cst_fluctuating_lambda_project.pdf).
