---
name: boat-model-geometry
description: Build, refine or debug a 3D boat from photos, plans and owner corrections. Use for hull surfaces, deck transitions, cabin and helm fit, moving hatches and furniture, GLB or CAD outputs, walkthroughs, lighting and visual validation.
---

# Boat model geometry

Inspect the current source, units, generation pipeline and working viewer. Preserve the user's stack, coordinate convention, interaction contracts and accepted details. Use boat-model-intake for gaps. For an isolated edit, capture the failing view and restrict rebuilding to the affected dependencies.

## Establish the shape

1. Define longitudinal stations from a stable reference such as the transom, lateral offsets from centerline and elevations from a fixed baseline. Map these to engine axes once. Track protrusions separately. For multiple hulls, locate each hull axis and the connecting structure.
2. Match camera direction, roll, perspective and crop before changing geometry. Fit several fixed landmarks across the frame, then check a second angle. Use pixel ratios only for near-coplanar features in a rectified or nearly square view. For example, a 60 px opening beside a 240 px known 2 m edge suggests 0.5 m under these conditions. Keep depth provisional. Use orthographic views for dimensional checks.
3. Block out keel, chines where present, sheer, deck breaks, glazing, roofline and appendages. Compare silhouette and negative spaces before detail. Keep the unseen bottom approximate without sections or haul-out evidence.
4. Loft compatible cross sections with consistent vertex order and shared feature lines. Add stations where curvature changes. Use smooth continuity along fair surfaces and hard normals at intentional creases. Close the stem and transom explicitly. Mirror confirmed symmetric form only. Check a section grid for kinks, twists and sudden width changes.
5. Derive connected moldings, rails and paint from common curves. Let downstream parts follow a corrected parent surface. Recheck adjacent openings and hardware footprints after changing a boundary. Read [diagnostics and release checks](references/checks.md) for specific faults and viewer validation.

## Fit the occupied space

- Resolve deck undersides, sole heights, bulkheads, stairs and openings together. Use hull sections at several heights to constrain cabinetry, berth, seating and headliner. Shape tapered footprints directly. Share boundaries for mating cushions, tables and ledges.
- Reserve tank and machinery envelopes early with boat-model-systems. Inspect vertical sections through the floor, hatch and equipment. Maintain usable aisles and access. Escalate contradictory constraints instead of shrinking measured parts.
- Identify the stationary frame and individual moving leaves. Place the pivot on the actual hinge axis, reparent moving hardware while preserving its world pose, and derive each pose from the closed transform. For sliding, folding or removable assemblies, use the observed motion. Sample the swept volume, refine near tight clearances and check adjacent moving parts together.
- Keep editable geometry separate from generated exports. Use stable part names and groups for shell, decks, furniture, lids and each service. Provide purposeful inspection views and cutaways for otherwise hidden work. Use readable panel art and restrained material contrast at the actual viewing distance.

## Close the loop

Regenerate affected outputs, exercise the relevant release checks and compare the owner’s view plus an independent angle. Show what changed, what was verified visually or numerically, what remains inferred and which single reference would improve it most. State any untested viewer or export. Preserve accepted corrections as named constraints or regression checks.
