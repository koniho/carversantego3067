# Correction patterns and release checks

Use these cases as diagnostic examples. Confirm the target vessel independently.

| Symptom | Inspect first | Implement and verify |
|---|---|---|
| Fine line at bow | Wireframe and unlit solid, then paint layers | Join corresponding chine endpoints to one stem curve. Collapse degenerate tip triangles. Check winding, normal splits, texture wrap and overlapping color layers head-on and grazing. |
| Extra step across tapered stern | Cross sections through fill, light and inlet | If the photograph shows one face, derive a continuous patch from shared boundaries. Seat fittings on it. Check whether the whole rub rail needs moving before adjusting handles. |
| Deck narrows before a fitting | Plan view and minimum tread width at the fitting | Fit the landing and transition together. Check flange footprint, edge margin, shoe contact and the path to the next level. |
| Window, switches or stanchions float | Local surface normal and edge tangent | Build a local frame at the mounting point. Project the tangent onto the face, derive the other axis by cross product and orient the base flush. Check from the side and inside. |
| Cabinet hits bed or roof | Sections at front and back plus door sweep | Constrain casework by overhead rake and window mullions. Compare bedding taper and hinge position to evidence. Preserve known dimensions and flag unresolved interference. |
| Lowered table floats | Support plane and cushion base | Derive both positions from one outline. Align the underside with its actual ledge, account for thickness and verify pedestal behavior. |
| Hatch opens onto solid floor | Cutaway with closed panel hidden | Cut the host opening and lining, provide a rim and reveal the right compartment. Keep unrelated decks intact. |
| Interior edges disappear | Neutral material pass, then exposure and ambient light | Preserve light finishes with small bevels, roughness separation and local contact shadows. Check highlights and lettering in exterior and cabin views. |

## Viewer acceptance

- Save camera pose, field of view, aspect ratio, visible groups, lighting and opening state with each repeatable inspection view. Separate camera selection from effects and visibility unless a preset explicitly combines them.
- Check port, starboard, bow, stern, overhead, an oblique view and the owner’s problem angle where relevant. Include one view below or behind the repair. Compare before and after at the same framing.
- Test open, intermediate, fully open and closed again. Check linked labels, handles and hit targets. Hidden or transparent covers should allow selection beneath them in inspection mode. Reset should restore visibility and poses.
- For walkthroughs, test forward relative to view, turn versus strafe, narrow passages, near clipping, touch gestures and control occlusion on the requested device or identify emulation. Preserve established bindings.
- Check model bounds, units, mirror orientation, missing textures, duplicate surfaces, console errors and load time. Reopen the actual export independently. Confirm which interactions live only in viewer code. Check deployed revision and cache when publishing is requested.
- For a physical print, keep the full-size master. Scale a derivative, inspect closed solids, wall thickness, clearances and assembly seams at output size. Do not claim seaworthiness from a printable shell.
