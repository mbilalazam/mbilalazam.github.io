---
layout: page
title: The Strange Symmetry of Majorana Fermions
description: How topology and superconductivity combine in the search for particles that are their own antiparticles.
img: assets/img/project_majorana/majorana_cover_gemini.png
importance: 1
category: work
related_publications: false
---

A coffee mug and a donut look nothing alike, but a topologist treats them as the same object. Each has exactly one hole, and you can deform one into the other by stretching, without cutting or gluing. What matters is not the shape but the feature that survives every smooth deformation.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid
       path="assets/img/project_majorana/fig1_mug_donut.png"
       title="A coffee mug and a donut, equivalent in topology because each has one hole"
       alt="A coffee mug and a donut side by side, illustrating that both are topologically equivalent with one hole"
       class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
In topology a coffee mug and a donut are the same object, because each has one hole.
<span style="font-size: 0.9em; color: gray;">(Image created using Gemini 2.5 Pro)</span>
</div>

The same question can be asked of quantum states instead of pottery. If one state can be turned into another smoothly, without closing the energy gap, the two share a topology. That one idea runs through everything below, and it is what links the mathematics to real materials and eventually to quantum computing.

---

## Topology in Quantum Matter

Geometry protecting quantum behaviour is not a thought experiment. Topological insulators, found in the mid-2000s, conduct electricity along their edges while the interior stays insulating. Chemistry does not account for this. The conducting edge states are protected by the geometry of the system's wavefunctions, which is why small imperfections in the material cannot remove them.

The obvious next question was whether superconductors do something similar. They do, and what they produce is stranger: topologically protected quasiparticles sitting at exactly zero energy. These behave like Majorana fermions, particles that are their own antiparticles.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/project_majorana/fig1_particle_hole_symmetry.png" title="Particle-hole symmetry, the cornerstone of superconductivity" alt="Two energy-versus-momentum band diagrams joined by an equals sign, one marking a filled electron state and the other an empty hole state, labelled 'same state'" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Particle-hole symmetry in a superconductor: a filled electron state and an empty hole state describe the same excitation.
</div>

---

## The Geometry Behind Quantum States

To see where that protection comes from, look at how electrons move inside a crystal. Their motion is described by a Bloch Hamiltonian, a map of how energy varies with momentum. As an electron travels through this momentum space its wavefunction twists, picking up what is called a Berry phase.

That twisting gives an integer, the Chern number, which works as a topological fingerprint for the material. Changing it means tearing the structure rather than bending it, in the way that punching a second hole in a donut turns it into a pretzel.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/project_majorana/fig2_sommerfeld_landau.png" title="Electron-like and hole-like levels around the Fermi energy, and the two superimposed under particle-hole conjugation" alt="Two energy level diagrams: panel (a) shows electron-like levels above and hole-like levels below the Fermi energy; panel (b) shows them superimposed under particle-hole conjugation" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Electron-like levels sit above the Fermi energy and hole-like levels below it (a). Superimposed under particle-hole conjugation, each electron state is matched by a hole state (b).
</div>

---

## Superconductivity and Particle-Hole Symmetry

Cool a metal far enough and its electrons stop scattering independently and bind into pairs. These Cooper pairs move through the material as one collective wave, and that is what superconductivity is.

The paired state brings a symmetry with it. Every electron has a counterpart, a hole, and an excitation of the superconductor is a mixture of the two, called a Bogoliubov quasiparticle. At zero energy the electron and hole parts of that mixture become indistinguishable, so the excitation is its own counterpart. That is a Majorana mode.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/project_majorana/fig3_excitation_comparison.png" title="Excitations in the normal and superconducting states, with a gap of 2 delta opening where the normal-state bands cross zero" alt="Energy-versus-momentum curves comparing the normal state, where bands cross zero, with the superconducting state, where a gap of 2Δ opens" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
Excitations in the normal and superconducting states. Where the normal-state bands cross zero energy, superconductivity opens a gap of 2Δ.
</div>

---

## The Kitaev Chain

The cleanest place to watch this happen is a toy model, the Kitaev chain: a one-dimensional row of spinless superconducting sites. For the right choice of parameters, two zero-energy modes appear, one at each end.

Neither end holds a whole particle. Each carries half of one, and only the two taken together make up a single ordinary quantum state.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/project_majorana/fig5_majorana_chain.png" title="The one-dimensional Kitaev chain, with zero modes localised at its two ends" alt="One-dimensional chain of six sites with hopping amplitude t between neighbours and pairing amplitude Δ" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
The Kitaev chain: sites coupled by a hopping amplitude t and a pairing amplitude Δ, with the two zero modes localised at opposite ends.
</div>

---

## Majorana's Idea and Quantum Computing

The particle itself was proposed in 1937 by the Italian physicist Ettore Majorana, as a solution satisfying

$$
\psi = \psi^*.
$$

Nothing matching it has turned up in high-energy physics. Condensed matter is a different case, because there the condition can be met by an excitation rather than by a particle, and superconductors and nanowires are where those excitations may already exist.

What makes the modes useful is how they behave when moved around one another. Exchanging two Majorana modes changes the joint quantum state, and the change depends on the order the exchanges happen in. This is called non-Abelian statistics, and it is the basis of topological quantum computing: the information sits in the pair rather than at either end, so local noise cannot easily corrupt it.

<div class="row justify-content-sm-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/project_majorana/fig6_trivial_vs_topological.png" title="Trivial and topological superconducting spectra, distinguished by whether the loop traced by d(k) encloses the origin" alt="Two plots of the d(k) vector in the dx-dz plane: for |μ| > 2t the loop misses the origin (trivial superconductor); for |μ| < 2t it encloses the origin (topological superconductor)" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
The loop traced by d(k) in the dx-dz plane. It misses the origin for |μ| > 2t, giving a trivial superconductor, and encloses it for |μ| < 2t, giving a topological one.
</div>

---

## The Full Report

This page leaves out the algebra. The complete treatment, with the derivations behind each figure, is in [the technical report (PDF)](https://github.com/mbilalazam/mbilalazam.github.io/blob/main/assets/pdf/topological_majorana_project.pdf).
