---
layout: page
title: "How Big Is Everything? The Geometry and Volume of a Closed Universe"
description: How large a universe that curves back on itself can be, and what its volume implies about dark energy.
img: assets/img/project_volume_of_closed_universe/closed_universe_cover.png
importance: 2
category: work
related_publications: false
---

## Three Possible Geometries

General relativity ties the shape of the universe to what is in it: matter tells spacetime how to curve, and the curvature tells matter how to move. Depending on how much there is, the universe takes one of three shapes.

- A flat universe, endless and balanced, like a sheet with no edge.
- An open universe, curved outward like a saddle, expanding forever.
- A closed universe, curving back on itself like a sphere, finite but with no boundary.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_volume_of_closed_universe/geometry_of_universe.jpg"
       title="The three possible cosmic curvatures: open, flat and closed"
       alt="Three cosmic geometries side by side: a saddle-shaped open universe, a flat universe and a spherical closed universe"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
The three possible curvatures of the universe: open, flat and closed.
<span style="font-size: 0.9em; color: gray;">Image credit: NASA/GSFC via <a href="https://phys.org/news/2015-05-universe.html" target="_blank">Phys.org</a></span>
</div>

All three come out of the same family of equations, the Friedmann equations. Their origin is covered in [How the Universe Learned to Expand?](/projects/friedmann-equations/).

---

## The Four-Volume of a Closed Universe

In a closed universe you could in principle travel far enough in one direction and arrive back where you started, in the way you can circumnavigate the Earth. That raises a question with no obvious answer: how big is a universe like that?

The quantity to compute is not the volume of space at an instant but the four-volume, the region of spacetime enclosed by the past light cone. That cone contains everything we can see or influence.

Getting at it means starting from the closed Friedmann-Lemaître-Robertson-Walker metric and integrating the spacetime volume along the cone, which brings the curvature and the expansion of the universe into a single expression.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_volume_of_closed_universe/light_cone_diagram.svg"
       title="Light cone in two space dimensions plus time, with the future and past cones meeting at the present"
       alt="Double light cone in two space dimensions plus time, with future and past cones meeting at the present"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Light cone in 2D space plus a time dimension, more commonly referred to as <em>spacetime</em>.
<span style="font-size: 0.9em; color: gray;">Image credit: Wikipedia via <a href="https://en.wikipedia.org/wiki/Light_cone" target="_blank">Light Cone</a></span>
</div>

---

## What Curvature Does to the Volume

In flat spacetime the volume inside a light cone grows smoothly with time, the cone widening into empty space.

A closed universe bends those paths inward. Light that would have carried on in a flat cosmos curves back instead, and the volume you compute changes with it. The difference is small, but it is where the shape of the universe shows up, and it can be written out as a series of curvature corrections, term by term.

---

## Why the Volume Matters for Causal Sets

There is a reason to want that expression exactly rather than approximately. In causal set theory spacetime is not smooth. It is made of discrete elements, each one a fundamental unit of volume, and the number of elements in a region fixes its geometry.

In that framework the cosmological constant, the energy driving the acceleration of the universe, is predicted to fluctuate inversely with the total spacetime volume. So the analytic four-volume of a closed universe is not only a geometric result. It is what connects the discreteness to the expansion.

That thread continues in [Causal Set Theory and the Fluctuating Λ Hypothesis](/projects/causal-sets-fluctuating-lambda/).

---

## The Full Derivation

The derivation runs from the FLRW metric, through the integral over the past light cone, to the expansion in powers of curvature, and it is the continuum foundation for modelling quantum fluctuations in spacetime volume. It is in [the complete derivation (PDF)](https://github.com/mbilalazam/mbilalazam.github.io/blob/main/assets/pdf/project_volume_of_closed_universe.pdf).
