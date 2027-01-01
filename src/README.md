# Carver Santego 3067 · 1988
Photo-based visual model. The boat is built in metres with x forward from transom, y up from approximate waterline, z starboard from centerline. Each group in boat.mjs becomes a separate node. The view presets in ui.html refer to group order.

## Rebuild
Extract into an empty working folder. Use Node 22 or newer and Python 3. From the folder containing this README run

    mkdir -p ../outputs
    npm install --no-save three@0.187.0 @napi-rs/canvas@0.1.100
    node export.mjs
    node verify.mjs
    python3 build.py

Open the resulting HTML in Chrome. Drag to rotate, scroll to zoom, right drag to pan. Settings controls time of day (Day, Dusk or Night), the camera light and highlighting independently. Enable Keep layers and access to preserve layers and access when changing views. Otherwise view buttons restore preset cutaways and access. Import the GLB into Blender or Three.js for mesh editing.

## Basis
Owner photos and descriptions. Nominal hull length 30 ft, nominal beam 11 ft excluding trim. Freshwater tank centered under salon, 45 US gal nominal, 33 by 22.5 by 15.5 inches. Long side assumed fore and aft. Tank station, fittings and hose routing estimated. The two 350s flank the Onan. Motors, Alpha drives, trim tabs, generator, aft tanks and sump are schematic exterior representations. Concealed structures, cabin clearances and all unseen details are approximations. No complete wiring, plumbing or internal engine parts. Some surfaces overlap or remain open. Unsuitable for fabrication, hydrostatics or service decisions.

## Walkthrough revision
- 00:42–01:31. Boarding steps, stern ladder, coaming lockers and glass door. Owner photographs override the listing boat for the stern moulding, blue canvas and teak treads.
- 01:42–02:30. Forward-facing rear lounge, two swivel chairs and three instrument faces. Dial readings are decorative.
- 02:43–04:00. Counter aft of the port head, mirror, undercounter appliance, galley drawers, cooktop and sink. The microwave follows the owner photo, with an illustrative keypad and clock reading.
- 04:09–04:54. Forward seat, shelf and berth trim, vanity, shower and head. The owner's electric toilet takes precedence over the listing's manual fixture.
- The walkthrough does not verify the machinery or hose runs. Owner-supplied outer dimensions for the 30 US gal holding tank are 37.5 by 18.5 by 11 inches. Its long axis is assumed to run fore and aft. Its center lies 5.52 m forward of the transom in the bay indicated by the owner. Port and starboard stringers and the adjacent frame location are illustrative. The toilet enters the port wall. Waste cap shows the fitting beside the port bow cleat. Waste pump-out traces the hose under the berth to an estimated low connection on the forward tank wall. Exact heights, offsets and concealed bends are illustrative.
- The four stern recesses, boarding step depths, rail positions and ladder-to-glass clearance are estimated. The door can be hidden to show the opening.

## Stern drives and ladder
The swim ladder is a separate node named SwimPivot. The two teak treads fold against the transom with the top tread flush with the fender rack. In view #163, click the retaining clip or ladder to deploy or fold it. The modeled clip releases first and re-engages last. The clip motion and lower tread spacing are estimated from the photographs. The GLB includes a deployment clip. Reverse it to stow. The folded rails and hinge feet sit in two open-ended channels in the swim platform. The 50 mm clear width, 40 mm depth and pivot setback are estimated from the stern photo. The stationary five-tread bridge ladder is at the port glass. The twin stern drives share a Gen I shape. Gear ratio, propeller pitch, rotation, exact mounting height and hydraulic routing are unverified. The mirrored installations are intended for visualization.

Drive shape references
- https://marinepetrolparts.com.au/pages/mercruiser-alpha-one-gen-1-drive-aftermarket-parts
- https://www.dougrussell.com/mercruiser-alpha-one-gen-i.html
- https://midwestboatrecyclers.com/products/1990-mercruiser-3-0-alpha-one-gen-i-outdrive-assy-1-98r

## Interactive access
Click or tap a lid or door to reverse its motion. Explore under Doors, hatches & blinds lists the movable parts, including paired cockpit lockers, three engine-room panels, three salon floor covers, the bow hatch and three doors. Highlight moving parts helps identify them. A view can hide a layer while its opening state persists. The Battery selector view opens the lower starboard locker. The selector is a static replica. Click the shore power cap to see the estimated socket detail. The Head view opens its door on entry. The GLB carries one animation per item plus the folding ladder. Use one clip at a time to preview individual mechanisms. Hinge locations, travel, door type, locker contents and panel divisions are visual estimates. Moving parts have no collision solver.

## Fuel fills
Both fittings are on the port end of the transom per the owner. In Fuel fills, turn either fill layer off to trace the other one. The outboard fitting is provisionally assigned to port and the inboard fill follows the same port side run before crossing above the tanks to starboard. The hose paths, connectors and assignments have not been verified aboard. The model does not represent a fuel installation plan.

## Interior curves and benches
Salon seating shows the swept dinette and settee, asymmetric table, port worktop and rounded peninsula. The dining area and galley follow the walkthrough around 02:43 and 02:57, with upholstery colors from the owner photos. Both exterior benches use the same bench function, with different mounting positions and widths. Cushion radii, rib spacing and end support angles are estimated.

## Salon fit
The stair edges run from the centerline to 730 mm starboard. Both aft seat returns meet these edges. The port forward return angles toward the center aisle. The two table posts sit 201 mm to port on the fresh water hatch. Click the carpeted cover to lift the assembly for inspection. Tap the tabletop to lower it to the seat base or raise it for dining. Views 186 and 187 show both positions. View 188 shows the fixed wooden support lip around the three seat runs. Its projection and thickness are estimated. The telescoping mechanism is illustrative. The rectangular lid spans the full opening, including the forward port corner. The lift motion is illustrative. The tank is centered 2.978 m forward of the transom with the SHURflo pump on a pad in front of it. These offsets are estimated from the owner's aft-facing salon photo. Use Looking aft and Salon seating for comparison.

The starboard settee turns inward about 22 degrees toward the galley. The peninsula, trim, cabinet and end of the settee share the same angle. The rake is estimated from the companionway view. The shelf behind the angled cushions follows their back edge.
The port cabinet base and wood-edged top follow the outer dinette curve and taper toward the head. Depth and aisle clearance are photo estimates.
The Overheads view shows three port lockers to the head partition and four starboard lockers in one level run over the window. Both start at the aft window tip. Door widths and the forward limit are estimated from photos. Each has an actual cutout with trim, its own top hinge and a hollow bay. The 14 degree slope, 30 mm clear hole and hinge travel are estimates.
Cabin doors shows the head door swinging outward on the forward jamb and the accordion partition stacking to port. The 600 mm leaf, 90 degree swing, berth opening width, 18 folds and footboard dimensions are estimated.

## Interior controls
W/S follow the viewing direction, including pitch, at 1.61 m/s. A/D turn left and right at 90 degrees per second. Shift+A/D strafe at walking speed. Shift+W/S retain fast travel. Drag to look, Q/E descend and ascend, and Escape returns to orbit. Movement can pass through geometry.
Click each salon blind to stack its thin slats or lower it. The single hinged bow hatch is accessible from Forward hatch and Bow. The Battery selector view opens the lower starboard locker. The selector is a static replica. Click the shore power cap to see the estimated socket detail. The Head view opens the entry door. Click the two curved vanity doors, angled drawer or forward cabinet. The additional shelf and counter follow the owner photo. Cabinet depth, drawer and hinge motion are estimates. Close the head door to see through to the berth.

## Water fill
The blue-capped deck fitting sits on the port cockpit coaming above the vents. The thicker white fill hose follows an estimated route across the engine beds aft of the raised cabin webs and along the port side of the freshwater tank before turning into the lower forward fitting. The upper forward hose is the vent. For visualization, it follows the fill back to a separate fitting on the port riser below and forward of the cap. Neither the vent route nor the outlet location is verified on the boat. Head partitions follow the underside of the bridge and foredeck.

## Flybridge moulding

Port helm locker (#165) shows the storage compartment between the cup holders. Tap the black metal door or its latch to fold the entire lid forward through 180 degrees. Tap the raised lid to close it. Dimensions and travel are estimated from the helm photos.
Helm storage (#167) slides to starboard under the instruments. The port wing locker (#168) slides forward independently. View #177 looks along its lower passage into the under-dash storage and opens both sliders. Tap either smoked acrylic door to open or close it.

Views #169 through #172 show the recessed instruments, wheel and controls. The printed legends and dial textures are embedded in the GLB. Gauge readings are illustrative and hour counters are blank. View #173 shows the relative heights estimated from the seated reference photo. The two pedestals are 120 mm shorter, the instrument console is 65 mm higher and the wheel hub sits 110 mm higher relative to the console.

View #175 opens the hinged locker to show the cavity extending beneath the port cup holder toward the bow. The liner follows the forebody with an estimated 20 mm allowance. View #176 shows the tapered trim fascia and single recessed cup well below the throttle levers.

View #174 shows the estimated 80 mm horizontal step spanning the entire white band between the gauges and lower controls. The black port lid follows the upper ignition panel angle. The port wall slider sits 55 mm farther aft to clear the revised sill.

The upper tier projects beyond the salon stripe on both sides and across the curved brow. The 94 mm projection and 58 mm edge height are estimates from the owner photographs.

## Controls panel
Explore opens with eight overview shortcuts. Areas groups 200 cameras by location, and Systems groups 108 by equipment. Tap the view name to open the current topic with its related cameras first. Search by topic, view title or number such as #307. Press / to search all views and controls, Enter for the first result, or Escape to clear search. Tap the active tab again to dismiss its panel, or swipe down on the panel header. Home restores the exterior and clears cuts. Settings remembers lighting, highlighting and camera preferences in this browser.

## Transom update
The landing has a curved rub rail, a recessed center panel, sloping returns and flat steps. Use Swim ladder and click the ladder itself. Trim tabs shows the port blade with the platform hidden. Both hinge strips follow the local hull slope. Tab width, chord, ram position and platform dimensions are photo estimates.

## Aft bench and transom
Bench hinge (#223) shows the recessed tub and its three pins. The estimated 95 mm cushion overhang follows the owner photo. Click the base to fold it forward. Both side supports and the back remain fixed. Bench locker shows the full-width shelf on wooden cleats. Locker floor and Batteries hide the shelf. The inside floor sits 2 inches below the cockpit sole, giving about 18 inches of clear depth. The aft framing drops 15 mm to clear the tub. Seat height and framing are estimated. Both trays have 6-inch walls. The hinge travel, battery sizes, slat spacing, port clearance and four fender well dimensions are estimates. Dusk illuminates the white centerline stern lamp between the bench and rub rail.

## Port profile
Both the night broadside and haul-out photos guide the tapered navy band, higher cockpit sides, twin vents, angled window ends and shorter canopy. Perspective, trim and waterline are approximate. Nominal hull length and beam remain unchanged.

## Exterior upholstery
Aft bench, Helm bench and Helm seats show the shared triangular side profile. Piping wraps the beveled side panels and follows the ribbed seat and back inserts. The pedestal chairs each have one divided insert per cushion. Each bench has two five-channel inserts. Only the cockpit seat base pivots.

Views 290 and 291 show the paired gear lube reservoirs mounted through individual shelf cutouts and their separate runs to the drive braids. The owner confirmed the bottom outlets and destinations. Bottle dimensions, left-to-right assignment, brackets, floor penetrations and concealed paths are estimates. Each reservoir stays visible with its drive when the shelf fades.

Views 300–301 show the cockpit sole and hatch pulls. The fixed boarding area and narrow perimeter strips share the molded diamond finish with the three moving covers. Fixed seats under the perimeter and shared seams keep the engine room concealed with the covers shut. The 6 mm seat thickness is estimated. Each cover leaves approximately 40 mm of smooth gelcoat around its edges. Borders are estimated.

Views 294–299 show the flybridge sole, the pattern with furniture hidden and the raised landing from the helm and cockpit. The landing and bench base form one molding. The step ends an estimated 50 mm beyond the forward socket rims. View 298 hides the upholstery to expose the rounded setback. Its modeled 332.5 mm rise follows the existing bench height. The depth, tread spacing and rail bends are estimates. Separate patches leave the riser smooth. View 299 shows the landing texture inset 45 mm from the bench and continuing beneath the rail sockets. The pattern also runs under both helm seat bases.

Views 292 and 293 show the upper bridge grab rails. The estimated 25.4 mm tubing has 45 mm centerline bends with three intermediate supports per side. Both ends are free with an estimated 31 mm clearance to the sloped side.

In Bench locker, click a slat or use Fade shelf under Access to switch between 5% and full opacity. The galley has a 12-inch stainless basin and four inboard-facing stove controls.

Control panel, DC power and AC power show the starboard salon distribution boards. Most breakers have round black bases. ON and OFF are printed on opposite sides of each lever. The legends and meter numbers are printed textures in the viewer and GLB. Tap any fitted branch or main toggle to flip it right for on or left for off. View #164 shows the switches close up. Matching green pilot lights follow the toggles. The controls are illustrative and do not energize equipment. Selectors and meters remain static.

Bimini and Helm rail show the four crowned bows, paired V supports, stays, swept screen rails and returned handrails. Mount stations and tube dimensions are estimated from the photographs.

Service shows two forward panels and one continuous aft cover. The port cover lifts and slides clear of the flybridge ladder before tipping up. This motion and the bracket height are illustrative. Highlight moving parts includes the folding swim ladder.

The Bimini and Bimini hinges views show the bent aft supports and fixed representations of the pivot joints. The Starboard coaming view shows the continuous cockpit return and shore power inlet.

Battery cables isolates the two positive feeds, grommet, batteries and selector. Both leads run through the engine room and rise in the gap between the boarding wall and the bench tub. They enter through the starboard locker opening. Exact offsets and terminal assignments are illustrative. This is not a wiring diagram.

### Foredeck details

The flat center section stands an estimated 2 inches above the adjacent foredeck and blends down to the pulpit. The 556 mm gap between the grab rails matches the outside width of the hatch frame. The single opening has a molded recess and a hinged smoked lid. The bow rail returns horizontally across the pulpit. Dimensions of the recess, stem eye and spotlight are photo estimates.

Salon views #63 and #64 show the curved corner shelves and separate upholstered sections. The port ledge continues to the cabinet. Shelf depths and cushion divisions are estimated from photographs.

Fuel tanks are 80 US gallons each, 24 inches high with an 8-inch center gap. The nominal rectangular envelope ignores corner radii and wall thickness. Retaining the estimated outer span gives 47.56 inches across and 16.19 inches fore and aft. Forward faces stop 18 mm before the salon wall.

## Generator cooling
Views #65 and #66 isolate the generator circuit and starboard strainer. The strainer is directly aft of the starboard tank near its outboard end, above the through-hull. The hose runs aft of the starboard tank to the pump mounted on the shared fuel tank platform in the center gap (view #92), then to the Onan. Component shapes, hose paths, fittings and mounts are illustrative.

## Forward berth
Click the mattress or select Berth hatch (#67) to reveal the shared platform. Click the lid to restore the bedding. View #68 isolates the AC and water heater. The AC sits on the starboard side at an estimated 60 degrees, with the pan shifted 5 inches forward along the centerline relative to its earlier position. The platform follows the bed walls with an open bilge beneath and at least one inch of clearance to the hull. Heater dimensions, hinge placement and plumbing are estimated from owner photographs.

View #69 shows the forward port couch return and worktop aligned 4 inches outboard of the aisle face of the head partition. The appliance panel is recessed beneath the worktop.

The carpet ends at the berth. The separate full-width wood platform is modeled 1½ inches above the carpet. View #70 traces the tan AC cooling hose from the sump-bay pump and the cream pan drain back to the sump along the starboard side of the holding tank. View #71 isolates the galley and head drains running directly outboard to their respective starboard and port outlets. Platform height and concealed hose paths are estimates.

Layers has 12 visibility presets and 64 individual switches in 14 groups. Collapse Show only to reach the group controls. Counts show visible and total layers. Each group checkbox switches all of its members.

New visitors can start or skip the one-minute walkthrough. Replay it from Explore → Overview or [share the automatic tour](https://koniho.github.io/carversantego3067/?tour=1). Use Back, Pause, Play and Next to present at your own pace. Interacting with the model pauses playback. Escape, × or Finish restores the original view. Reduced-motion users start in manual mode.

The downloadable GLB groups 64 layers in 14 categories using the same prepareLayers function as the viewer. Layer IDs are in node extras and the root carries the 12 preset definitions as layerPresets. Interactive controls live in the web viewer. The viewer resolves camera exclusions against those groups before dividing the assemblies recorded by captureLayer into independent controls. Keep camera definitions in their original order for bookmarks. Assign every new view to one directory topic, and every layer to one group. The gear lube routing view isolates both feeds through their braided connections.

In the sump compartment, the port intake feeds the AC pump. The starboard through-hull is unconnected.

Views #72 and #73 show the Little Giant 3-MD-SC (581503) AC pump and PAR 37202 sump pump. Motor labels follow the photographs. Brackets, fittings and hidden bends are approximate.

View #74 shows the upper coil discharge to a dedicated starboard hull fitting. Its position near the berth is estimated. The pan drains independently to the sump.

Views #75 and #76 isolate the Onan MCCK and its discharge. The outlet is the forward of the two low starboard stern fittings. The generator details and hose bends around the starboard engine are illustrative.

View #77 shows the combined exhaust and cooling water passing through an aft starboard waterlift and rising to the enlarged outlet. Dimensions and hidden routing are estimates. View #78 shows the closer rail and forward windscreen rake. View #79 shows the two rails per side at the helm ladder landing.

Views #80 and #81 show the rear shade and its rise and drop to the sliding door header. The ladder clamps, starboard mounts and canvas profile are estimated from the photos.

Views #82–84 show the engine fuel system, selector panel and isolated lines. One selector per engine with a pickup from each tank is inferred. Both spin-on filters are modeled on the forward starboard corner of their respective engines. The second filter position, valve layout and hidden routes are estimates. The lines end at the filter inlets.

Views #85–87 show the exposed MCCK drive, dedicated starboard fuel supply and aft tank fittings. Onan 927-0121 (Spec H, March 1983), figures 9 and 26 and supplement 927-1135 (Spec J, May 1988) informed the pump geometry. Pump variant, hidden connections and fitting centers are estimates. The owner identified the additional pump between the tanks, starboard fuel source and uncovered drive.

Views #88–91 show the transom profile, drive mounts, hollow swim platform and inset joint. Estimated geometry includes an 11.6° forward rake toward the keel, a 35 mm inset on each side before trim, an aft taper and an 83 mm recess with extra material at the ladder mounts.

View #77 positions the generator waterlift outboard of the starboard pulley end, just aft of the strainer. The wet exhaust curves around the front of the starboard engine into the side inlet, then leaves through the top. Its two hose connections and mounting height are estimated.

View #93 isolates both V8s from below. The oil filters assume standard low port-side mounts on both blocks. Remote mounts have not been confirmed.

View #94 looks through the berth doorway at the continuous twin-roll padding. The equipment platform clears the fascia and port wall, and the frame follows the angled hatch corner.
View #95 opens the bow hatch. The metal extrusion and deck recess meet at the outer seat with a single lining inside the opening.

View #96 shows the five salon RGBWW fixtures. Settings controls all five together with warm white, cool white, RGB color, brightness and off. Fixture spacing and beam spread are estimates. The third starboard light sits under the lower galley locker.
View #97 shows the two teak cubbies, AC keypad and wall-mounted Hue remote. Click its four zones to toggle the salon lights, increase or decrease brightness, or cycle through warm white, cool white and the selected RGB color. View #98 shows the separate berth RGBWW light just aft of the hatch. These controls simulate the lights in the viewer.

View #182 opens the berth hatch to show the headboard seated on the fixed platform. View #99 shows the angled blue headboard, shelf and mirrored anchor locker. The viewer renders a live reflection from inside the cabin with the hatch shut. The GLB uses silver surfaces. Hatch swing and shelf depth are estimated.

View #100 looks at the port salon mirror. Live reflections and the angle-dependent silver sheen are viewer effects. The GLB uses a polished silver material for environment reflections.

View 101 shows the port microwave worktop and one sliding pantry beside the mirror. The estimated 390 mm opening has a 420 mm overlay front and 370 mm shelves. Travel and shelf spacing are estimated from the video. The viewer adds grain over the solid wood tone of the GLB.

Night is available under Settings → Time of day or with ?night=1 before any view hash. The scene uses direct and diffuse moonlight, red and green sidelights, a white stern light and the adjustable RGBWW interior fixtures. Night temporarily disables the camera lamp and moving-part highlight. The window glow approximates salon light through tinted glass. Lighting effects are viewer-only.

Views 102–104 cover the raked stern wings, bow and side decks. Cleat spacing, sizes and symmetry are estimates from the owner photos and walkthrough. The chain passes to port of the center cleat.

View 105 shows the microwave flush against the port mirror. Views 106–108 show the stowed Danforth, chain entry into the anchor locker and transverse stock. Roller spacing, hardware dimensions and chain lay are estimated. The anchor is fixed in its stowed position.

Views 109 and 110 show the salon window shelves. Each has 4 inches of clear storage depth behind a shaped front wall. The blue trim sits an estimated 6 mm above the microwave.
The viewer and GLB share a woven palm print across the mattress, bench seat and backrest.
The blinds hang inside the shelf recesses with an estimated 6 mm clearance above each shelf floor when lowered.
View 111 shows the Princess stove. Click the glass, center latch or raised lid to toggle it. Knob depth, burner spacing and hinge travel are photo estimates.
The window surrounds rake inward to meet the cabinet bases. The end returns follow the cabinet corners and the port run stops against the mirror. Rake and light bar widths are estimated.

View 43 shows the recessed electrical panel with both speaker centers aligned to the panel. Views 112 and 113 show the salon headliner and the port glass continuing into the head. The forward helm profile, windshield and searchlight positions and shortened bow grab rails are estimates to accommodate the full salon height at the stateroom bulkhead.
Views 114 and 115 show the three underwater fittings. The bronze rims and screens are illustrative. The starboard fitting in the sump remains disconnected.

View 107 shows one chain turn around both legs of the pulpit cleat and the lowered anchor shank beneath the keeper. Pin height and chain size are estimated. View 63 shows the stepped shelf walls flanking the companionway. View 29 shows the folding aft cushion extended over the rear ledge and forward hinge with the original seat board retained.
View 116 shows the cockpit bell beside the starboard door frame. Tap the bell or clapper for a silent swing. Tap again to restart it. The GLB includes the same motion as Ring cockpit bell. Bracket height, bell profile and patina are estimated from the photograph.
Views 24 and 25 show four-inch returns above the lower cockpit lockers and narrower engine-room panels. Step height and side margins are estimated. Upper and lower hatch faces align on each side. Their sizes are estimated from owner photos. Views 117 and 118 show the starboard landing and hatch pair.

The helm windshield is positioned relative to the wheel and compass independently of the salon roof. Its rake and distance from the dashboard are photo estimates.

Views 287–289 show both navigation light bases and the anchor keeper lanyard. The texture continues beneath the hardware.

Views 283–286 show the same molded diamond finish on both side decks, the raised foredeck, the sloping bow panels, the ramp and both sides of the pulpit. The layout preserves a smooth border at the edges and continues under fittings up to working openings. Panel outlines and margins are estimates.

Views 279–281 show the modeled diamond non-skid on the swim platform, molded boarding steps and coaming caps. Smooth gelcoat separates each patch from the edges and ladder recesses. The pattern and inset distances are estimates. The folding ladder and bridge ladder keep their teak treads.

The locker ledges follow the lower side decks over the hatches and flatten at the aft landing. The molded landing depth and nonskid margin are estimated.

Views 119 and 120 show the aft flybridge wings, wraparound rub strip and faceted cockpit shoulders. The projection and moulding dimensions are estimated from the stern photos.
The salon glazing and bridge ladder share an estimated 14° forward rake from vertical. The upper and lower cockpit hatches sit flush with the door jamb wall on each side.

## Layout review following pre-geometry-review

Views 122 and 123 show the bow in perspective and plan. Dimensions describe the model. The photos give proportions only.

- The two foredeck grab rails begin an estimated 38 mm forward of the curved middle tier. Each rail runs forward on three feet to the aft side of the hatch recess. View 179 looks aft along the pair. The clear span is 556 mm with the hatch centered at x = 7.744 m. The forward frame edge sits 127 mm aft of the mirror. The light moves with the hatch, and the liner panels taper into the mirror perimeter.
- Views #226 and #227 show four deck posts and one pulpit post on each side. Their forward rake, four-screw shoes and narrow U-shaped nose are estimated from the owner photos. The perimeter rail remains level forward at y = 1.991 m. The rail and lower wire sweep inward with matching tangents at each join and straighten at the pulpit posts. The nose corners have a modeled radius of 136 mm.
- The topsides widen progressively toward the bow with a rounded stem and a molded shoulder below the foredeck. The maximum beam station, chine, bottom and waterline reference remain fixed. The forward window sill now ends at deck height. The side ledge is still narrow beside the glass. Its true width needs a measurement.
- The bridge nose and blue band turn more gradually into the sides. The 14° salon door rake, cockpit steps and swim platform retain their previous layout. The helm centerline distance from wheel to upper windshield rail is about 0.92 m. Both this distance and the door angle remain estimates.

Views 269 and 270 show the port and starboard salon sliders. Tap the middle pane to open it and the overlapping glass to close it, or use the independent window controls. Each travels an estimated 867 mm aft on an inner track following the cabin taper. Blinds operate independently. Both window animations are included in the GLB.

Views 266–268 show the rail mounting plates, port exterior frame and starboard interior trim. The deck extends up to 34 mm farther outboard per side above the unchanged rub rail, blending into the original stern and foredeck. All ten side deck plates and both pulpit plates sit within the deck outline. The frames have matching silver faces inside and out, recessed seals, flat dividers and drainage slots. Trim details and deck widths are estimates from the owner photos.

The cabin sides now taper from x = 1.038 m to the forward window corner at x = 6.092 m. At the forward end each side moves in 74 mm at the glazing and 39 mm at the roof. The panes remain coplanar on each side. The soffit takes up the difference under the unchanged bridge lip. Sampled lower wire clearance to the cabin skin including the window frames is about 103 mm per side. These are visual estimates pending measurements of the side deck and cabin at both ends of the glass.

Views 78 and 178 show the helm in profile and plan. The 152.4 mm aft move of the console, pedestal seats, lockers and windshield is an estimate. Both tiers have elliptical leading edges. The forward centreline of the striped tier follows the window slope. The four starboard overhead doors share a shorter opening under the curved roof, with continuous space above the original shelf.

The smaller bow hatch uses the Bomar 995 as a size reference only. Factory fitment is unconfirmed. Flange 556 mm square, deck cutout 501 mm square, opening 489 mm square and lid 567 mm fore-and-aft by 560 mm across. See view 95 for the open frame.

### Twin controls (views 125–129)

View 129 exposes the helm run. Both pairs stay at bridge level to the aft corner of the shifter compartment, enter the starboard wall and descend about 75 mm aft of the distribution panel surround (estimated). The four cables spread into one row through the narrow section between the exterior and salon liner. All four controls follow the starboard chase aft and turn across the transom below the extinguisher. Each red throttle follows its shift cable forward before branching to the carburetor. The starboard shift is blue and the port shift is black. Both plates stand vertically between the starboard riser and flame arrestor on their respective engines. Blue bands identify port and gold bands identify starboard. Each V8 has a separate lower shift cable. From the drive it passes between the flywheel housing and exhaust pipe, under the starboard rear mount, back toward the transom and up behind the steering gear to the shift plate. See the [MerCruiser installation manual](https://static.perfprotech.com/files/home/techtips/alpha-shift-adjust.pdf#page=14), pages 71 and 97, V8 figure 74901. This static illustration estimates plate position, linkage, starboard assist and hidden bends. Penetrations through the console, deck and transom are schematic. Do not use these curves for cable lengths or installation clearances.

### Section cuts

Open Section and choose a plane. Enable Advanced to combine planes. Move a slider to enable a cut at 1 cm increments. X measures forward from the transom, Y upwards from the model waterline and Z to starboard from the centreline. Flip reverses the retained half. Combine planes, disable an individual cut or reset all three. Add ?section=z to start with the port side removed, x for a transverse section or y for a horizontal section. Cuts persist across camera changes. The viewer clips visible surfaces and picking, suspends mirror reflections and leaves the GLB unchanged. Cut faces are open.

### Battery charger

View 130 shows the Professional Mariner NEWPRO 20/35 outboard of the port engine. The 12 × 8 × 7 inch case follows the [period NEWPRO 20 specification](https://www.richardanderson.net/TechSavvy/CAL_BOATS_files/Cal%209.2%20Owners%20Manual.pdf#page=9). The photographed three-bank unit has a 20 A power supply rating and 35 A charging rating. Position and mounting are estimated. The ammeter is static. Two orange leads indicate the visible cable exit only. AC feed, bank assignments and return paths remain unverified.

### Mobile navigation

Tap Explore, then Salon to enter the cabin. In Walk, drag on the scene to look around while moving the lower-left stick with your other thumb. A small push moves slowly. Movement stays level. Hold Up or Down to change height. Tap the reset arrow to return to the current camera position without changing layers, sections or doors. Tap Orbit for pinch zoom and two-finger pan. The camera can pass through walls.

### Galley tambour doors

View 131 looks at the rounded end of the peninsula. Tap either door to open it independently, or use Aft Tambour and Forward Tambour in the access menu. The paired slats meet halfway around the curved track and return into straight side pockets. Pocket depth, pulls and the interior shelf are estimates. The GLB includes an animation for each leaf.

### Head cabinetry and basin

View #132 looks into the spherical basin, 6 inches deep from inner rim to drain. In #5, tap either curved vanity door, the angled drawer, or the forward cabinet. In #113, the plain wall meets the headliner above the window. Port overhead cabinets end at the salon partition. The two rounded openings share a 44.9-inch span and the salon's 4-inch sill depth. The lower face sits about 1.6 inches farther outboard. Setback, trim and hinge positions are estimated.

### Galley storage

Use view #133 to open the black refrigerator on the angled return, the shallow drawer above it, the door under the sink and one stack of three half-width drawers. The forward half of the drawer bay is modeled as a fixed panel. The forward tambour turns behind the rounded end to clear the fridge. View #105 shows the port microwave. Tap its door or release button. Appliance interiors, hinge positions and travel are estimates.

The viewer closes the under-sink door before extending the refrigerator drawer and vice versa. Their paths cross in the corner. Play these GLB clips separately.

### Stateroom entrance and galley vent

The clear opening is about 38.5 inches, with a 3-inch return beside the head. The starboard jamb meets the worktop edge and overhead cabinet base. The mirrored cabinet faces converge 28 mm per metre on each side, with the port run ending at the head. The topsides fair in slightly earlier while preserving the hull stations below the chine. View #134 shows the vertical grille above the stove. Taper, vent dimensions, and door height are photo estimates.

### Exterior taper and stateroom finish

View #135 looks straight down with the bow up. The topsides taper an additional 61 mm per side at the widest adjustment near the forward hatch. The correction fades into the existing rounded stem. The deck shoulders, rub rails and bow rail follow the new line, with the keel and underwater sections unchanged. The stateroom folds use the same teak finish as the galley tambours.

### Aft coaming

View #136 shows the port quarter. Both coamings have a rolled top edge, inward-sloping upper face and a narrow molded break above the twin louver frames. The cap radius (14 mm) and reveal (about 21 mm at the stern) are estimated from the owner's stern, dockside and quarter photos. The four-inch locker step and boarding landing remain level.

### Coaming levels

Views 302–307 show the cockpit molding. The cap stays broad through the water fill before narrowing to the aft window point. The upper wall steps inward 8 mm and turns around the aft face. The lower ledge rounds the transom with a 34 mm outside radius and a tighter 15 mm return above the shelf for the grab rail. The wall radii reach 36 mm below the step. Dimensions are estimated from the owner’s photographs.

View #137 follows the lower molded edge from the 1.059 m seat landing up to the side deck beneath the aft salon window. The upper cap rises separately and tapers into the window surround. Both profiles are mirrored. Heights and bevels are inferred from photographs.
The upper shoulder narrows at every station into the recessed blue band below the bridge wing. The ceiling edge follows that taper.

### Stern end faces

The liner flares out at its foot to leave about 99 mm of exposed tread above each lower locker. The inner edge of the cap has an 8 mm roll. The water hose follows the concealed port chase. The shape and routing are inferred from stern and boarding photos.

The aft shoulders and fitting locations are photo estimates. The port water fill sits just aft of the rising shoulder. The paired fuel caps follow the raked transom below the port end of the bench. The shore inlet sits on the lower starboard return below the grab rail.

The stern rub rail center is 29 mm above the nominal fender rack top. Its lower edge meets the rounded rack lip. The rail and navy stripe rise smoothly to the original bow datum. Both aft cleats seat directly on planar fiberglass returns.

The cockpit cap rolls into a diagonal return above the widening window step. Photo-based estimates are mirrored port and starboard. View 141 shows the transition by the port water fill.

The circled port fill lies on the raised shoulder alongside the cabin before the taper. View 139 centers the cap. The fore-and-aft position and hose bends are inferred from the owner photos.

View 142 follows the shared coaming roll on both sides from the stern to the fill station. The ledge rises to the aft window point ahead of the port fitting.

View 143 shows the fuel fills, stern light and shore inlet on a continuous transom face. Its rake follows the existing rub rail and boarding step.

Views 144–146 show the hand-drawn Rumrunner II lettering and the two 30 Santego emblems. The viewer compresses highlights above 0.61 linear RGB and uses less ambient and camera light to retain cabin detail.

Views 147 and 148 show the port French doors above the berth bench and two independently opening starboard compartments. Both starboard doors hinge forward. The stacked split, dimensions, teak finish and hardware are estimates. The tall cabinet extends from the equipment deck to the headliner, with the lower door above the notched mattress.

View 149 shows the shortened starboard foot and the port bench turning inward toward the bow. View 150 shows the shelf and recessed brown tambour with a rounded opening. View 151 shows the drop-down cabinet below the blue berth edge. Cabinet depths, slat travel, bench angle and clearances are visual estimates.

View 152 shows the starboard wall and sloping headliner meeting at the blue bolster. The port shelf runs beside the mattress below the tambour. The A/C and return grille moved together 250 mm forward and 40 mm to port to clear the starboard cabinet footprint. The subsequent A/C-only shift keeps the 60 degree orientation and increases grille clearance. These translations and the revised hatch and hose runs are estimates.

The galley grille shares the silver finish of the berth return. For the smaller downloadable GLB archive, run `cd ../outputs && python3 ../src/package_glb.py` after export, then rerun verification from src. The packaging step shares identical binary blocks without changing mesh coordinates or animations.

The port seat, backrest and French doors share the bench angle. The seat ends are fitted to the aft bulkhead. Each wall-colored door has the same wood lip as the drop-down front. Storage runs down behind the backrest to an estimated floor 220 mm above the model waterline. View 181 shows the seat about 420 mm above the sole and 286 mm below the mattress, with two blue padded rolls.

The two blue rolls at the foot of the mattress meet the light-colored starboard cabinet return. The equal-height lower and upper doors pivot forward just aft of the rolls. Their split, depth and finish are inferred from the doorway photograph.

View 153 shows the condensate fitting on the aft starboard pan edge. View 154 shows the cooling supply and condensate drain sharing the aft cutout. The outlet hose goes directly from the upper coil to the starboard through-hull above the platform (view 74). Cutout dimensions and hose bends are estimates.

View 155 shows the navy stripe continuing across the original hull surfaces to the stem on both sides.

View 98 shows the berth light and hatch on one raked panel. The longitudinal wood trim follows the 560 mm lid width. The molded surround meets the outside of the frame flange. The fixture center is modeled 430 mm aft of the hatch center to clear the sloped recess. Light size, setback and recess depth are estimates.

View 148 shows the stacked starboard locker with two 275 mm wide doors and matching wood pulls on the aft edges. The case and doors are 25 percent wider. The estimated fit moves the foot, grille and A/C forward another 70 mm and cuts the mattress around the wider return. The port bench and French doors are unchanged.

View #156 opens the upper starboard cabinet. The supply duct passes through a 7-inch step to the splitter directly behind the galley grille. View #157 isolates the duct and blower. The 7-inch main duct turns aft below the berth, then rises beside the hull liner. The fore-and-aft hanging rail sits below the upper branch. The concealed bends, flattened blower transition and splitter dimensions are estimates. The upper branch runs forward along the cabinet ceiling to the round beige stateroom vent (#158). The grille size and louver angle are estimated.


View #159 shows the Vector Compact with the air duct hidden. The standard VCP/M16K in Marine Air Systems’ June 1999 guide (drawing M1020036L, printed page 3) measures 20.25 inches wide by 12 inches deep by 13.63 inches high, plus a 4-inch motor projection. The model uses the 2-inch condensate pan and 7-inch main duct from pages 4–5. The cover illustration guides the component layout. The exact variant, fittings and internal geometry are unverified.

View #160 shows the overhead light and its black rocker. Each of the five salon fixtures and the berth light has an independent switch. Effects and the Hue remote still control their respective groups. The model shows the covers installed. The recessed fixtures have a 152 mm width and a 4 mm projecting flange, estimated from the photos. View #161 looks along the continuous starboard locker. Each salon light has a separate protective cover rising an estimated 26 mm above the locker floor. Only the end panels remain behind the doors on both sides.

View #24 opens the white-lined port cockpit compartments. The estimated freshwater fill hose in #37 passes forward of the compartments and outboard of the cockpit sole before turning toward the tank.

View #162 shows the stainless handrail from the starboard fender rack to the cockpit landing, the latched gate cable and the intermediate tread below the rub rail. Rail bends, tread dimensions and the raised shore power inlet position are estimated from the stern photos.

- View 183 shows the fitted teak step, continuous port nightstand and upholstered berth edge.
- View 184 opens the salon sump access. The carpeted board is estimated from the aisle photo at 24 × 18 inches fore-and-aft by athwartships. The lip reduces the clear opening by 26 mm on each dimension. The adjacent covers and sump equipment retain their positions.

View 189 looks down on the dinette. The port edge runs perpendicular to the aft edge. The forward taper and bowed aisle edge follow the owner’s marked plan and companionway photos (view 258). Both port table corners share centers with the cushion fronts and wooden ledge. Estimated plan radii are 92 mm at the two port corners, 65 mm at the forward aisle corner and 123 mm at the aft aisle corner. The nominal inner seat radius is 110 mm before upholstery roll-off.

Views 190–191 show the lidless Raritan Crown Head and its exposed starboard discharge elbow. Tap the seat to swing it on the rear hinge. Marine-size dimensions assumed from Raritan's [Crown Head drawing](https://raritaneng.com/pdf_files/crown_head/L1005crownheadv0203.pdf). Base details, hinge travel and underfloor hose routing are estimated.

Views 192–193 show the Crown Head freshwater inlet behind the bowl and the below-floor supply. View 196 shows the cold line tee in the sump compartment. The compartment, cold supply and rear drop are owner-confirmed. Exact tee placement, fittings and hose bends are estimated. Toggle Domestic plumbing under Water and sanitation to show the supply routes together.

Views 194–195 isolate estimated domestic plumbing. The pressure pump supplies both mixers and the cold heater port. The hot line returns to both mixers. The handheld shower is shown on a diverter from the vanity mixer. The existing sink drains retain their separate port and starboard outlets. The shower pan drains by gravity to the sump, with the PAR discharge traced only to the apparent port bend. The unused starboard intake stays unconnected.

The lines cross above the frames below the fixed floor and share the sump bay. No additional limber holes are modeled. Two small service penetrations in the removable equipment platform align with the existing heater tails. Supply colors identify circuit function. These are illustrative routes, not a verified installation schematic.

Views 197 and 198 show the two port stripe vents and their separate fuel tank connections. The forward fitting is assigned to the starboard tank, with a crossover alongside its fill hose. The aft fitting serves the port tank. View 199 shows the holding tank vent leaving an estimated upper port-side fitting and passing above the forward frame. The waste vent trace ends under the floor. Its hull exit is unknown. Fuel vent positions, assignment and concealed paths are estimated from the owner's photos and model clearances.

View 48 frames the complete aft starboard locker opening. The 284 × 108 mm selector panel is estimated from the photograph, slightly below center and toward the aft end. Its lettering and breaker ratings use a texture atlas.

In the Foredeck group, choose Chain cover and tap the chrome lid to open or close it. The aft hinge swings through an estimated 110 degrees. The exported animation is Open ChainPipeLid.

The pulpit has one centerline brace from the stem to a flange approximately 50 mm aft of the roller slot. See Foredeck → Pulpit support. The lower fitting location and tube diameter are estimated from the side photo.

All four lifting strakes follow the outside of the V bottom. Their half-round profiles meet the hull along both edges, leaving the inside of the port bilge smooth (views 255 and 271).

Bow paint follows the hull across the chine and stem. The bottom paint rises to just below the bow eye and the navy stripe levels out above it. Paint heights are photo estimates. See Foredeck → Bow paint.

Engine room views 203–206 isolate both banks of the two MerCruisers. Each has a block cooling-water drain and a downward-facing exhaust manifold drain per bank. Brass plug shapes and exact locations are estimates.

Engine room views 207–208 compare the two accessory drives. The model assumes a common short alternator/circulation pump belt and an additional steering belt on starboard. Casting shapes, badges, brass drain fittings and pulley positions are visual approximations.

View #209 isolates the generator, hoses and stringers. The raw-water feed crosses aft of the starboard tank and follows the port inner stringer to the Onan. The wet exhaust follows the starboard inner stringer before crossing the lowered bed to the waterlift. The short outlet still rises to the original hull fitting. Hose paths and clip positions are estimates.

## V8 seawater circuits
Engine room views 210–213 show port and starboard cooling, the starboard steering cooler and an isolated circuit. Both circuits can also be selected in Layers. Intake water comes through each Alpha One shield. Only the starboard inlet passes through a steering oil cooler. Separate small hoses model the oil return. Water joins the exhaust at the elbows and returns through the transom Y-pipe.
Reference layout from MerCruiser Service Manual 6 section 4B (gimbal housing water tube and cover), MerCruiser seawater-cooled V8 flow diagram and 1988–95 5.7L Design II parts illustrations. Exact housing revision, tube coordinates, hose bends and cooler mounting are estimated.

Views #214 and #215 show the 16413-style thermostat housings matched to the boat photos. The installed hoses obscure the internal check-ball configuration. The model represents the external features common to 16413A3 and 16413A9. See Mercury Parts Bulletin 99-2 and the 5.7L Standard Cooling System (Design II) diagram.
https://www.mercruiserparts.com/Attachment/DownloadFile?downloadId=13
https://www.marineengine.com/parts/mercruiser-sterndrive-parts/57l-gm-350-v8-19881995/0b525982-thru-0f600999/standard-cooling-system-design-ii

Engine room views 216–218 show the estimated MerCruiser front mounts and rear flywheel housing supports. Two adjustable isolator feet per engine sit on level stringers. The aft mounts land on the inner transom plate. The bed height follows the underside of the shared tank platform. Bracket dimensions and fastener locations are approximate.

View 282 shows the longer carpet pile at the sump hatch. Views 277 and 278 show the closed carpeted floor and open wooden hatch undersides from the same angle. The freshwater, sump and holding tank panels each carry 9 mm of heathered carpet over 14 mm of plywood. A matching normal map gives the curled yarns relief under changing light. The layer thicknesses, grain and color are estimates. The top of the carpet and the underside of the board preserve the existing hatch elevations.

Views 274–276 isolate the black-painted plywood supports. Both tank shells sit ½ in below the closed salon hatches. The holding tank is 4½ in shallower and its platform sits 4½ in higher. The sump platform is shown level with the freshwater base. The ¾ in plywood thickness, low-profile lids, vent location and exact equipment positions are estimates.

Views 272 and 273 show the rise from the engine beds and the fit under the salon floor. Views 259 and 260 show the stringers alone and with tanks and sump fitted. The four modeled stringers continue the engine-bed centerlines at 397 and 1,017 mm either side of center. Each continuous 81 mm wide lower member follows the hull. Above the level engine beds the webs rise to meet the cabin floor, with local relief under the sump hatch landing. The deck fill, vent and shore line turn inboard behind the raised webs. The hot and cold lines follow the inboard face of the port inner web above the holding tank. Service holes for crossovers, drains and supplies are inferred for visualization. Width, height and hull fit are estimates. The port dinette well ends at the inner stringer, with the pump discharge and leads on the outboard side. The transverse frames meet the stringers by design. These checks describe model geometry only.

Generator platform (#219) and pan (#220). Owner confirms black-painted plywood across the inner stringers and low generator hose runs. Estimated sheet thickness of 30 mm fills the gap to the drip pan. Edge reliefs clear the V8 feet. The waterlift base and side inlet are lowered to preserve the descending wet hose while keeping the hull outlet fixed. Dimensions, clips, bends and waterlift details are inferred.

Views 261–263 show the aft bilge pump, starboard limber hole and transom clearance. The generator assembly moves forward 150 mm relative to the previous estimate, leaving about 160 mm at the aft edge of the plywood. The pump and corrugated discharge follow the owner photo, with the generator on the left in view 261. The lower aft corner of the starboard inner stringer sets the bore location, with the full rim inside both faces. Views 264 and 265 show the inferred run along the transom and the two starboard outlets. The larger forward fitting serves the generator. The smaller aft fitting is the suspected bilge outlet. Its position and the hose path beyond the limber hole are photo-based estimates. The pump size, limber bore, wire routing and platform gap are visual estimates.

Generator mounts (#221). Onan MCCK operator manual, mounting cushions (Figure 2), https://www.acmerevival.com/wp-content/uploads/2022/09/Onan-MCCK-Marine-Genset-Manual.pdf . Engine-end tubular and generator-end conical cushions, 1.6 mm generator snubber gap and pan end clamps. Pan, foot profiles, fastener locations and bonding strap path estimated from references. The owner confirms the shared AC and heater base (#68) is also black-painted plywood.

Painted equipment plywood (#68 and #219) uses an estimated charcoal finish with face grain and visible plies on cut edges. Interior joinery shares a lengthwise grain texture, with curved edges mapped by distance along the perimeter. The port shelf retains its separate plank texture in the viewer and GLB.

Morse Incom control (#176) and underside (#222) follow the owner’s photos and eBay listing 316836086627. Plate spacing, linkage details and cable assignments are visual estimates. The four control cables descend from their ferrules to the helm sole before turning aft (#228). The levers are in neutral on the sloping switch panel. View #225 shows the lowered cup shelf and pedestal at the helm sole. The cockpit bench (#223) has an estimated 95 mm overhang with the hinge moved aft.

Salon (#100), head (#224) and berth (#99) mirrors update on each visible draw. Each pass includes nearby room layers and culls meshes outside the mirror aperture. Objects in adjoining spaces may be absent in reflections. The GLB uses polished surfaces.

### Alpha One Gen I transom assemblies (views 229–230)
The fixed shield follows the transom rake. The steering yoke surrounds the bellows and meets the separate bell housing at the side pivots. Static visual reconstruction, dimensions estimated. References include [Gen I housing drawing](https://www.marinepartsplus.com/catalog/mercruiser/serial/R-MR-ALPHA_ONE_Transom_Assembly_1983-1990/%2B99964/2203-30), 94992S ring photos and [37-13682A90 graphics](https://mercstuff.com/decals.htm). Side, rear and trim ram artwork is canvas-printed on curved surfaces.

### Sump connections (247–249)
The shower enters forward. AC condensate enters on starboard near the forward corner. The external PAR draws from the starboard side outlet aft of the condensate inlet and is controlled by a float inside the container. The discharge appears to loop toward port. Its destination is unknown. Hose bends, wire routing, switch position and bracket dimensions are estimates. The port AC intake has a vertical Ron-Vik 5733390 with a 305 µm screen on a port wall bracket. The PAR motor faces port and the pump head faces starboard. The forward port draws from the sump, and the aft port discharges toward port. The Little Giant AC pump mounts on the forward wall. The mounting foot and hardware are estimated.

### Salon storage (250–253)
Tap a seat pad to lift the set below the overhead lockers. Lids park just below the pads. Tap a raised piece to lower it. From above, tap the exposed edge of an opening to return its lid or the exposed seat base to return the set. Lowering the seats first closes the lids. In views 250–251 the parked pieces are hidden from above to keep the openings accessible. Views 252–253 show them from the side. The lifting heights are illustrative.

The port dinette has one continuous locker around both returns, accessed through three openings. The starboard locker extends beyond its long center hatch, with the floor higher on the outboard side. Each of the four seat lids carries its silver flange and screws. The flange overlaps the fixed base and lifts off with the lid. Flange profiles, hatch dimensions, pulls, liner thicknesses and the roughly 5-inch step are visual estimates. The GLB includes lift animations for both seat sets, the four lids and the lower bilge hatch.

### Aft port dinette bilge (254–257)

The aft port seat opening exposes a second lid in the locker floor. Both lids sit just outboard of the port inner stringer to keep the opening clear. Their lateral position is estimated. The lower lid’s silver flange and four screws lift with the panel, just like the seat lids. Tap it to lift it through the seat opening. Closing the upper lid closes the floor lid first. The cutout continues through the salon sole. View 255 shows the separate bilge pump and float, and view 256 looks aft through the limber hole toward the engine compartment. View 271 shows the full bay between the port stringers with the seat and sole hidden. The hole, pump pad and wiring are visual estimates based on the owner's photo. The pump model and exact dimensions are unknown.

The pump discharges overboard. The forward fitting of the port stern pair is a candidate only. View 257 shows a dashed amber illustration of that possibility. The trace is excluded from the GLB and all other views. The shower sump and its external PAR pump remain separate.

### Swim platform shell

Platform underside isolates the hollow boarding steps, molded landing and ladder channels. The hull carries the transom skin. Two narrow side flanges attach the platform to it. The three bolts per side, laminate thickness and fastener spacing are visual estimates based on the owner's description.
