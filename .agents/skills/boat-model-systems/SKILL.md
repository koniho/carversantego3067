---
name: boat-model-systems
description: Reconstruct and inspect installed systems in a 3D boat model. Use for engine rooms, bilges, tanks, mounts, drives, generators, electrical cables, cooling, exhaust, plumbing, through-hulls, hidden routing and system cutaways. Scope is visual modeling.
---

# Boat model systems

Use the existing model's units, frame and component names. Identify the requested configuration and revision. Read [worked examples](references/examples.md) for fit, variant, routing and inspection patterns. Use boat-model-intake to fill critical gaps and boat-model-geometry for the surrounding shell, mechanisms and viewer.

## Inventory and locate

1. Collect a wide view from a named hatch with camera direction, a second angle, close-ups of fittings and model markings, and dimensions or offsets from fixed structure. Ask only for missing evidence relevant to this edit. Use existing safe images. Track observed, measured, owner-confirmed and inferred properties independently.
2. Match equipment family, generation and installed variant. Compare photos with applicable diagrams using bolt pattern, port count, outlet angles and accessory locations. Use exploded diagrams for identity and relationships. Verify installed orientation independently. When ambiguous, show a provisional envelope and name the distinguishing detail needed.
3. Block in hull interior, transom, bulkheads, stringers, sole underside, hatch openings and fixed penetrations first. Place drives and machinery from interface centers and axes. Check mounts against bearing surfaces and inspect sections on both sides. Add detail in order of silhouette, interfaces, service points, then fasteners, finish and labels.
4. Measure tanks by oriented outside dimensions, offsets, clearances and protrusions. Check volume as a bound. Preserve measured sizes when fit fails. Inspect both ends against taper and the space above fittings. Distinguish the access opening from the tank outline and test whether the modeled lid and nearby furniture obstruct inspection.
5. Share common machinery geometry and override each installation separately. Confirm handedness, belts, accessory drives, cooling branches, drains, cable lengths and rear supports. For a single engine, outboard, saildrive or electric system, model only the interfaces present. Never import an example boat's equipment by default.

## Trace connections before drawing tubes

Maintain one row per connection or branch. Define equipment ports in local coordinates with outward direction, service and diameter if known. Transform them with their parent. Store structural waypoints relative to the structure that owns them.

| Service | From port | Intermediate nodes or landmarks | To port | Size and evidence | Unseen spans |
|---|---|---|---|---|---|
| Example drain | Sink tailpiece | Behind cabinet | Hull fitting inner face | Size unknown, owner identified outlet | Cabinet interior |

- Trace each system separately. Distinguish supply, return, vent, fill, discharge, cooling and exhaust where present. Show junctions explicitly. A crossing alone does not establish a connection. Keep unidentified endpoints open and labeled.
- Start curves tangent to fittings and approach the destination opposite its outward normal. Route via observed clips, penetrations and channels. Sweep the outside radius along the path. Check interpolated curves between waypoints for overshoot near walls and sharp bends. Use documented bend constraints when available.
- Join inner and outer fittings through the same opening on the actual hull surface. Check lateral and longitudinal station, elevation and local normal. Inspect with the shell restored. Mark uncertain spans with a legend, dashed overlay or separate estimated layer. Keep actual material colors available.
- Recompute dependent routes after moving equipment. Compare endpoint gaps against project tolerance, flag disconnected ports, accidental intersections, paths through solids and clashes with moving covers. Use bounding boxes to find candidates, then inspect sections or meshes to confirm. Exclude intentional mating contacts.

## Deliver an inspectable result

Provide a context view, system isolation and close-ups of changed interfaces as supported by the project. Keep fixed structure visible enough for orientation. Test visibility and reset, regenerate dependent exports and reopen the target output. Report observed versus inferred geometry, checks actually run, unresolved conflicts and the most useful missing reference. Treat inferred routing as visualization only. Never represent model fit as installation, service or safety approval.
