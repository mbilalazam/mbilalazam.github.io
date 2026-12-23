---
layout: page
title: "Gradient Diagnostics for GrapPA Training in SPINE"
description: Gradient norms that keep the same names whether GrapPA trains on its own or inside the full chain, so the two runs can be compared.
img: assets/img/project_spine_gradient_tracking/gradient_surface_cover.png
importance: 2
category: work
related_publications: false
---

<!-- Cover image: "Gradient ascent (surface)" from Wikimedia Commons, public
     domain, centre-cropped to a square. Generic rather than a plot from the
     study itself, which carries data. -->

[SPINE](https://github.com/DeepLearnPhysics/spine) reconstructs particle interactions in a liquid argon detector in stages. A segmentation network labels each voxel (shower, track and so on), a clustering step groups voxels into fragments, and the Graph Particle Aggregator (GrapPA), a graph neural network, links those fragments into particles and interactions. For the DUNE 2×2, my work is on the shower stage of GrapPA, comparing different ways of describing each shower fragment to the network.

GrapPA can be trained on its own (standalone), on truth fragments, or inside the full chain, on reconstructed fragments with the earlier stages held fixed. I wanted to compare the gradients of the two kinds of run. The weights are the same either way, but the names are not: the full chain nests GrapPA one level deeper, so the gradient columns in the two training logs never lined up.

I wrote a version that strips that prefix, giving a gradient norm per parameter with names that do not depend on how the network was trained ([PR #193](https://github.com/DeepLearnPhysics/spine/pull/193)). SPINE already had a [`GradientTracker`](https://github.com/DeepLearnPhysics/spine/blob/main/src/spine/model/common/gradient.py), and [François Drielsma](https://github.com/francois-drielsma) integrated the relative naming and depth-based grouping into it in [PR #209](https://github.com/DeepLearnPhysics/spine/pull/209), merged in Dec 2026. I am co-author of the commit and credited in the changelog. In a training config it looks like this:

```yaml
train:
  gradient_tracking:
    include_global: false
    metrics: [norm]
    auto_groups:
      - prefix: network.grappa_shower
```

Leaving `depth` out gives a norm per parameter; `depth: 1` groups by immediate child.

This came out of my GrapPA shower optimization work for the DUNE 2×2 at Argonne, with [Prof. Dr. Zelimir Djurcic](https://inspirehep.net/authors/1023592).
