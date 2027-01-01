import { EVERYTHING, FRAMEWORK_ONLY, type Framework } from '../lib/frameworks'
import type { MediaId } from './media'

/**
 * Optional local content for products, merged with the live Tebex data.
 *
 * Tebex stays the source of truth for names, prices, images and descriptions. Use this file only for extras:
 * a clean URL slug, galleries, requirements, compatibility labels, documentation links and changelogs.
 * Never put prices here.
 *
 * Linking an entry to a Tebex package:
 *  1. Recommended: pin it with the package's real identifier, e.g. `tebex: { ident: 'pkg_1234_5678' }`.
 *     Run `npm run tebex:packages` to list every package ident in your store.
 *  2. Otherwise `match.name` (a case-insensitive pattern) is tested against the Tebex package name and the first
 *     matching package in catalogue order wins; `match.exclude` skips names such as bundles.
 *     In patterns `_` counts as a letter, so use (?<![a-z0-9]) and (?![a-z0-9]) around names instead of \b.
 * An entry that matches nothing is ignored. Products without an entry still display normally.
 */
/** A resource delivered as part of another package (shown in an "Included in this package" section). */
export interface IncludedItem {
  title: string
  summary: string
  image?: MediaId
  highlights?: string[]
  /** Id of a guide in src/content/docs.ts. */
  docsGuide?: string
  /** Id of a gallery in src/config/showcase.ts. */
  showcase?: string
}

export interface ProductContent {
  /** Local handle used by site.ts (featured products, categories, featured release, showcase). */
  key: string
  tebex?: { ident?: string; id?: number; slug?: string }
  match?: { name: RegExp; exclude?: RegExp }
  /** URL segment, e.g. 'ms8000' → /scripts/ms8000. Keeps links stable when the Tebex name changes. */
  slug?: string
  /** Display name for cards and headings. Defaults to the Tebex name without tags like "[ESX, QBOX]" or "| …". */
  shortName?: string
  /** What it is, in a few words ("Heavy rotator wrecker"). */
  kind?: string
  /** Server frameworks it runs on. Drives the "What does your server run?" picker. */
  worksOn?: Framework[]
  /** What the buyer can change in the open files. */
  editable?: string[]
  /** One-line pitch shown under the product name. */
  tagline?: string
  /** Short card description. Defaults to the first paragraph of the Tebex description. */
  summary?: string
  /** Artwork used on banners. Defaults to the Tebex package image. */
  heroImage?: MediaId
  /** Extra screenshots shown after the Tebex images. */
  gallery?: MediaId[]
  /** YouTube video id. A video in the Tebex package media is used automatically. */
  video?: { youtubeId: string; title: string }
  /** Video hosted with the site, used when there is no YouTube video. `file` is relative to /public. */
  videoFile?: { file: string; poster: MediaId; title: string; note?: string }
  /** Short bullets for the featured release section. */
  highlights?: string[]
  features?: { title: string; items: string[] }[]
  requirements?: { required: string[]; optional?: string[] }
  /** Id of a guide in src/content/docs.ts. */
  docsGuide?: string
  /** External documentation URL. */
  documentationUrl?: string
  changelog?: { version: string; date?: string; notes: string[] }[]
  /** Other resources delivered with this package. */
  includes?: IncludedItem[]
}

export const productContent: ProductContent[] = [
  {
    key: 'ms-flightsim',
    heroImage: 'studio/flightsim',
    worksOn: FRAMEWORK_ONLY,
    editable: [
      'Aircraft list, prices, rent terms, locations, jobs and fees',
      'The framework bridge, for custom forks',
      'Translations (English and French included)',
      'HUD colours, panels, sounds and volume',
      'Aircraft, tablet and airport images',
    ],
    tebex: {
      ident: 'pkg_3248219_7324328',
    },
    slug: 'ms-flightsim',
    shortName: 'MS FlightSim',
    kind: 'Flight career and ATC system',
    tagline: 'Turn flying into a full roleplay career, from first lesson to airline captain.',
    summary:
      'A career map with ranks and 42 mission types, aircraft ownership, cockpit instruments and player-run air traffic control in one resource.',
    highlights: [
      'Train for two base licences and six specialist ratings, each with a practical exam',
      '42 mission types on one career map: cargo, charter, medevac, wildfire, heavy lift, coastal patrol, skydiver drops and more',
      'Pilot uniforms by rank and LED docking screens at the gates, both included',
      'Bring a co-pilot: shared instructions, shared map and split pay',
      'Run the air traffic control tower with real players',
      'Buy, rent, paint, insure and store aircraft',
    ],
    requirements: {
      required: ['oxmysql', 'ox_lib', 'ox_inventory', 'One of: qbx_core, qb-core or es_extended', 'OneSync (for the included MS-100 and MS-E fleet)'],
      optional: ['ox_target', 'PolyZone', 'qbx_vehiclekeys or qb-vehiclekeys', 'Game build 2699 or newer (MS-E electric drive sound)'],
    },
    gallery: ['store/flightsim-skydivers', 'ms100/apron-aerial', 'ms100/front34', 'ms100/cabin', 'mse/lineup-apron'],
    docsGuide: 'ms-flightsim',
    changelog: [
      {
        version: '5.2.0',
        date: 'December 2026',
        notes: [
          'New contracts: Coastal Patrol, Skydiver Drop and Rural Clinic Supply.',
          'Holiday contracts until January 6: Santa’s Gift Run, Hospital Toy Drive and Christmas Tree Airlift.',
          'Pilot uniforms by rank and VDGS docking screens are now included.',
          'Career badges now count every contract.',
        ],
      },
      {
        version: '5.1.0',
        notes: [
          'Drop anchor with any aircraft floating on water (K).',
          'Island contracts now work on every server.',
          'PAPI lights cost about 75% less while flying.',
          'Contracts that can’t run on your server are shown locked, with the reason.',
        ],
      },
      {
        version: '5.0.0',
        notes: [
          'Career map with contracts, live routes and every rating in one place.',
          '19 new contracts.',
          'Co-pilot checklists with a crew bonus.',
          'Minimum-altitude sectors built from the GTA V map.',
          'G1000 second screen on a tablet or phone.',
        ],
      },
    ],
    includes: [
      {
        title: 'MS-100 walk-in airliner',
        summary: 'A walk-in airliner with 16 passenger seats, pilot and co-pilot seats, ten working doors and five liveries.',
        image: 'ms100/front34',
        highlights: [
          'Walk into the parked cabin and take a numbered seat, or the pilot and co-pilot seats',
          'Doors l1, r1, l2, r2, cargo, aft cargo and four emergency exits',
          'Landing gear, landing lights (off, low, high), nav, beacon and cabin lights',
          'MS-E service vehicles dock to the matching doors (/ms100align)',
        ],
        docsGuide: 'ms100',
        showcase: 'ms100',
      },
      {
        title: 'MS-E ground support fleet',
        summary: 'Eleven airport service units in one resource, with working lifts, stairs, conveyors and doors.',
        image: 'mse/lineup-front34',
        highlights: [
          'TG-30 tug, BL-40 belt loader, GP-90 GPU, HD-18 fuel and PW-15 potable water',
          'LS-12 lavatory service, CT-70 catering hi-lift and PS-50 passenger stairs',
          'BC-25 baggage cart, PD-20 pallet dolly and TB-20 towbar, coupled to the TG-30 tug',
          'Detects QBox, QBCore or ESX automatically for fuel and vehicle keys',
        ],
        docsGuide: 'mse-fleet',
        showcase: 'mse',
      },
      {
        title: 'Pilot uniforms',
        summary: 'Airline uniforms by rank, worn from the pilot tablet.',
        highlights: ['Custom uniforms for male pilots', 'Base-game shirt and blazer outfits for female pilots'],
      },
      { title: 'VDGS docking screens', summary: 'LED screens that guide aircraft onto the LSIA and Fort Zancudo stands.', docsGuide: 'ms-vdgs' },
    ],
  },
  {
    key: 'ms320',
    heroImage: 'studio/ms320',
    worksOn: EVERYTHING,
    editable: [
      'Full or simple mode',
      'The manual key and the on-screen help',
      'How long the APU, engine start and navigation alignment take',
      'Ground power, and the balance of engine, cabin, alarm and voice sounds',
      'Handling and vehicle files',
    ],
    tebex: {
      ident: 'pkg_3248219_7931831',
    },
    slug: 'ms320',
    shortName: 'MS320',
    kind: 'Walk-in airliner',
    tagline: 'Cold and dark at the gate. Two engines running a few minutes later, every step done with the real switches.',
    summary: 'A narrow-body airliner your crew starts, flies and walks through: 201 working controls in the flight deck and a cabin with 158 seats.',
    videoFile: {
      file: 'media/ms320/trailer.mp4',
      poster: 'ms320/turning',
      title: 'MS320 trailer',
      note: 'Filmed in game with NaturalVision Evolved, a client graphics mod. It is not included.',
    },
    highlights: [
      'Working flight deck: 201 switches, knobs, levers and displays you use with the mouse',
      'Batteries, APU, engine start, fuel, hydraulics, air, lights and warnings that work together, plus an autopilot',
      'Two pilots share every switch and can hand the controls over in flight',
      'Flight manual in the seat (E): pictures of the panels, start-up steps that tick themselves off and a guided first start',
      'Walk in, walk around during the flight and sit in any of the 158 seats',
      'Four cabin doors, three holds and several cabin light scenes',
      'Three liveries: MikeScripts, Air Montréal and Sketchy Air',
      'Simple mode for servers that want a normal GTA plane: get in and fly',
    ],
    features: [
      {
        title: 'Performance',
        items: [
          'Under 0.01 ms with no MS320 near you',
          'About 0.4 ms for the pilot in the cockpit in flight, plus about 0.12 ms for the aircraft core',
          'Measured on our test server with the FiveM profiler and resource monitor',
        ],
      },
      {
        title: 'Good to know',
        items: [
          'It flies on GTA’s own flight model',
          'Radio beacons (VOR, NDB, ILS) are not simulated',
          'Airline traffic, a captain job and ground services with the MS320 come with the next MS FlightSim update',
        ],
      },
    ],
    requirements: {
      required: ['FiveM server with OneSync', 'ms_aircraft_core (included with your purchase)'],
      optional: ['MS FlightSim', 'MS-E ground vehicles (included with MS FlightSim)'],
    },
    docsGuide: 'ms320',
    changelog: [
      { version: '1.0.2', date: 'December 2026', notes: ['Less script time during power-up and on the ground: screens and sounds update only when something changes.'] },
      { version: '1.0.1', date: 'December 2026', notes: ['First public release.'] },
    ],
  },
  {
    key: 'ms8000',
    heroImage: 'studio/ms8000',
    worksOn: EVERYTHING,
    editable: ['Everything in `config.lua`'],
    tebex: {
      ident: 'pkg_3248219_7696768',
    },
    slug: 'ms8000',
    shortName: 'MS8000',
    kind: 'Walk-in business jet',
    tagline: 'A full-size private jet you can actually walk through, even in the air.',
    summary: 'Ultra-long-range luxury business jet with a fully walkable cabin, seven liveries and a printed glass cockpit. Standalone.',
    gallery: [
      'ms8000/studio-hero',
      'ms8000/night-ramp',
      'ms8000/airstair-door',
      'ms8000/cabin-overview',
      'ms8000/club',
      'ms8000/conference',
      'ms8000/entertainment-lounge',
      'ms8000/lounge-evening',
      'ms8000/master-suite',
      'ms8000/suite-night',
      'ms8000/galley',
      'ms8000/flight-deck',
      'ms8000/captain-view',
      'ms8000/six-liveries',
    ],
    highlights: [
      'Club, conference and dining, entertainment lounge and a private master suite',
      'Sit anywhere with F: crew seats, club chairs, a divan, a lounge chair and the suite bed',
      'Animated airstair door, baggage door, emergency hatch and gear doors',
      'Six luxury full-body liveries, plus a Paint livery that takes any colour from your paint menu',
      'Eight cabin lighting modes with a starlight headliner',
      'Landing lights follow MS FlightSim’s light switches when it runs',
    ],
    features: [
      {
        title: 'Exterior',
        items: [
          '34 m long, 31.7 m wingspan and 8.2 m tall, built to real business-jet proportions',
          'Four-pane wraparound windshield, drooped nose and blended winglets',
          'Board on foot: press E at the main door (or use ox_target) and walk up the airstair',
          'Nav, strobe, beacon, logo and inspection lights; H cycles taxi and landing beams',
          '7 liveries: Midnight Sapphire, Onyx & Gold, Emerald, Bordeaux, Champagne, Graphite & Platinum, and Paint in any colour',
        ],
      },
      {
        title: 'Walkable cabin',
        items: [
          'Club, conference and dining, entertainment lounge and master suite, plus galley, lavatory and baggage',
          'Sit anywhere with F: 2 crew seats, 8 club and conference chairs, a lounge chair, a 3-seat divan and the suite bed',
          'Cabin lighting modes: boarding, cruise, dining, lounge, night, sleep, full and auto',
          'Fully closed cabin: the only way off is the main door',
        ],
      },
      {
        title: 'Cockpit and integrations',
        items: [
          'Detailed flight deck with yokes, pedestal, overhead panel and printed glass-cockpit displays',
          'Optional MS FlightSim support: landing lights follow its cockpit light switches',
          'Built-in service points for the MikeScripts MS-E ground fleet',
        ],
      },
      {
        title: 'Performance',
        items: [
          '4 airframe LODs, from 139k triangles close up to 5k beyond 400 m',
          'The walk-in interior streams only within 70 m and switches to a light version beyond 35 m',
          'Every streamed file stays under FiveM’s 16 MB limit; textures are compressed with full mipmaps',
          'Low idle cost: nothing runs every frame unless you are on board or its lights are on',
        ],
      },
    ],
    requirements: {
      required: ['ms_aircraft_core (included with your purchase)'],
      optional: ['ox_target (open and close the doors from the target menu)', 'MS FlightSim (landing light sync)'],
    },
    docsGuide: 'ms8000',
    changelog: [{ version: '1.7.0', date: 'December 2026', notes: ['New Paint livery: colour the whole jet from your paint menu.'] }],
  },
  {
    key: 'ms-hwywrk',
    heroImage: 'studio/hwywrk',
    worksOn: EVERYTHING,
    editable: [
      'Keys, speeds, cable lengths, lights, sounds and permissions',
      'Every on-screen text (English and French included)',
      'Liveries: plain paint with a livery layer and UV guide',
    ],
    tebex: {
      ident: 'pkg_3248219_7692812',
    },
    slug: 'ms-hwywrk',
    shortName: 'MS HwyWrk',
    kind: 'Heavy rotator wrecker',
    tagline: 'A heavy recovery truck your players operate lever by lever.',
    summary: 'Turn and extend the boom, carry the winch hooks to a wreck, lift it, tow it and light up the scene.',
    highlights: [
      'Boom that rotates 360°, raises and extends in two stages',
      'Three winches with hooks you carry to the wreck by hand',
      'Wheel-lift that locks a vehicle and tows it like a trailer',
      'Outriggers that lift the truck off its wheels, and are needed before a heavy lift',
      'Amber lightbar, beacons, work lights and scene lights, with no siren',
    ],
    requirements: {
      required: ['FiveM server with OneSync'],
      optional: ['ESX, QBCore or Qbox (only for job permissions)'],
    },
    docsGuide: 'ms-hwywrk',
  },
  {
    key: 'ms-rollback',
    heroImage: 'studio/rollback',
    worksOn: EVERYTHING,
    editable: [
      'Keys, bed and winch speeds, tilt and slide limits',
      'Permissions, operating range and every on-screen text',
      'The props on the deck and where they sit',
    ],
    tebex: {
      ident: 'pkg_3248219_7889485',
    },
    slug: 'ms-rollback',
    shortName: 'MS Rollback',
    kind: 'Tilt and slide tow truck',
    tagline: 'Tilt the bed, walk the winch cable to the car, strap it down and drive off.',
    summary: 'A working rollback tow truck: the bed tilts and slides, you walk the winch cable to the car, and you strap it down. Standalone.',
    highlights: [
      'Bed that tilts and slides, worked from lever boxes on both sides',
      'Winch hook you carry by hand; the cable pays out as you walk and pulls the car up the deck',
      'Strapped cars ride with the truck, and the bed won’t move until every car is strapped',
      'Solid deck you can stand and drive on while it is lowered',
      'Five GTA company wraps (Benny’s, LS Customs, Hayes, Casey’s, SADOT) plus plain paint, and a template for your own',
      'Rotating amber beacons, deck work lights, side markers and tail lamps',
      'Opening hood: the whole nose tilts forward',
    ],
    requirements: {
      required: ['FiveM server with OneSync', 'A full server restart after the first install, so the bed parts load'],
      optional: ['ESX, QBCore or Qbox (only for the job lock)'],
    },
    docsGuide: 'ms-rollback',
    changelog: [
      {
        version: '1.1.0',
        date: 'December 2026',
        notes: [
          'Opening hood.',
          'Five company liveries, plus a template to make your own.',
          'Roof beacons now rotate properly.',
          'New on-screen key list that other scripts can’t hide.',
          'Siren setting changed to 163 to avoid clashes with other vehicles.',
        ],
      },
    ],
  },
  {
    key: 'ms145',
    heroImage: 'studio/ms145',
    worksOn: EVERYTHING,
    editable: [
      'Main, camera, mount and street name settings',
      'All languages: English, French, Spanish, German and Brazilian Portuguese',
      'Handling and vehicle files',
    ],
    tebex: {
      ident: 'pkg_3248219_7930117',
    },
    slug: 'ms145',
    shortName: 'MS145 Police Helicopter',
    kind: 'Helicopter + camera script',
    tagline: 'One flies, one works the camera, two go down the ropes.',
    summary: 'The helicopter and its camera script in one: a nose camera that locks on, a searchlight that follows it, and rappel from both side doors.',
    gallery: ['ms145/helipad'],
    videoFile: { file: 'media/ms145/trailer.mp4', poster: 'ms145/flying', title: 'MS145 Police Helicopter trailer' },
    highlights: [
      'Nose camera with normal, night and thermal vision',
      'Locks onto a vehicle, a person or a point on the ground and follows it',
      'Searchlight that follows the camera or the locked target',
      'Rappel from both side doors on real ropes: slide down, or let the winch pull you back up',
      'Three setups: Patrol, Tactical and Rescue (the rescue hoist is visual)',
      'Map lines, street names, markers and a compass drawn into the camera view',
      'Hover hold, helipad repair and refuel, and a live map blip for police jobs',
    ],
    requirements: {
      required: ['FiveM server with OneSync', 'GTA V Legacy'],
      optional: ['ESX, QBCore or Qbox (found automatically)', 'ox_lib (nicer menu)'],
    },
    docsGuide: 'ms145',
    changelog: [
      {
        version: '1.4.3',
        date: 'December 2026',
        notes: [
          'More server-side security checks for crew actions',
          'Memory with nobody flying down from 19.5 MB to 1.2 MB: the map lines load when someone boards',
          'Street names keep their style the first time you open the camera',
        ],
      },
      { version: '1.4.2', date: 'December 2026', notes: ['First public release.'] },
    ],
  },
  {
    key: 'ms-helipol',
    heroImage: 'studio/helipol',
    worksOn: EVERYTHING,
    editable: ['Every setting in `config.lua`, each one commented', 'Keys: each player can rebind them'],
    tebex: {
      ident: 'pkg_3248219_7426329',
    },
    slug: 'ms-helipol',
    shortName: 'MS Helipol',
    kind: 'Script only, for your own helicopters',
    tagline: 'Give your police an air unit that can find, follow and drop in.',
    summary: 'A stabilised camera with target lock, a spotlight everyone sees, plate reading and rappel for police helicopters.',
    highlights: [
      'Stabilised camera that locks onto a target and follows it',
      'Spotlight synced to every player on the ground',
      'Plate reader from the air',
      'Rappel down from the helicopter',
    ],
    requirements: {
      required: [],
      optional: ['ox_lib (notifications and keymaps)', 'OneSync Infinity (recommended for spotlight broadcast)'],
    },
    docsGuide: 'ms-helipol',
  },
  {
    key: 'ms-fire',
    heroImage: 'studio/fire',
    worksOn: FRAMEWORK_ONLY,
    editable: ['Config, framework bridge and interface files', 'Firefighter job names', 'Language (English and French included)'],
    tebex: {
      ident: 'pkg_3248219_7437723',
    },
    slug: 'ms-fire',
    shortName: 'MS Fire',
    kind: 'Fire alarm and inspection system',
    tagline: 'Buildings that raise the alarm, and firefighters with a reason to visit.',
    summary: 'A fire alarm panel your crew opens and wires, pull stations, synced strobes, sprinklers and inspections done by hand.',
    highlights: [
      'Fire alarm panel used on the prop itself: keypad, display, lamps and event log',
      'Unlock the cabinet and plug each zone into its terminal',
      'Pull stations, smoke detectors, synced strobes and working sprinklers',
      'Inspections by hand for pull stations, extinguishers and hydrants, signed on a paper tag',
      'Zone editor with a scaled plan of each room',
      'False alarm guard against players who keep pulling alarms',
      'Building overview with overdue inspections and GPS',
    ],
    requirements: {
      required: ['oxmysql', 'ox_target', 'One of: es_extended, qb-core or qbx_core'],
      optional: ['ox_inventory (recommended)'],
    },
    docsGuide: 'ms-fire',
    changelog: [
      {
        version: '1.6.0',
        date: 'January 2027',
        notes: [
          'New panel, pull station, strobe and sprinkler models.',
          'Inspections are now done by hand: pull stations, extinguishers and hydrants.',
          'Zone editor with a scaled plan, and its own siren, sprinkler and call settings for each zone.',
          'Sprinkler water falls as drops with splashes on the floor.',
          'False alarm guard: blocks, building limits, staff commands and an optional Discord log.',
        ],
      },
    ],
  },
  {
    key: 'ms-atc-tower',
    heroImage: 'studio/atc',
    worksOn: EVERYTHING,
    editable: ['The lift stops, in `config.lua`'],
    tebex: {
      ident: 'pkg_3248219_7729073',
    },
    slug: 'ms-atc-tower',
    shortName: 'MS ATC Tower',
    kind: 'Walk-in control tower for LSIA',
    tagline: 'A control tower at LSIA your controllers can walk into and work from.',
    summary: 'Lobby, working lift and a glazed cab overlooking runway 12R. Free.',
    highlights: [
      'Lobby, upper landing and control cab',
      'Working lift: press E inside the car',
      'Made with base-game props, so there is nothing else to install',
    ],
    requirements: {
      required: ['No dependencies (base-game props)'],
    },
    docsGuide: 'ms-atc-tower',
  },
  {
    key: 'ms-balloon',
    heroImage: 'studio/balloon',
    worksOn: EVERYTHING,
    tebex: {
      ident: 'pkg_3248219_7703463',
    },
    slug: 'ms-balloon',
    shortName: 'MS Balloon',
    kind: 'Flyable hot air balloon',
    tagline: 'A hot air balloon your players can really fly. Free.',
    summary: 'Burn to climb, vent to come down and drift on the wind, with room for a pilot and three passengers.',
    highlights: ['Burner lift, venting and wind at three heights', 'Room for a pilot and three passengers', 'Eight liveries'],
    docsGuide: 'ms-balloon',
  },
  {
    key: 'ms-vdgs',
    worksOn: EVERYTHING,
    editable: ['Stands: add your own in game or from another script'],
    match: {
      name: /(?<![a-z0-9])ms[ _-]?vdgs(?![a-z0-9])/i,
      exclude: /bundle/i,
    },
    slug: 'ms-vdgs',
    shortName: 'MS VDGS',
    kind: 'Airport docking screens',
    tagline: 'Gate docking screens that guide any aircraft onto its stand.',
    requirements: {
      required: ['No framework, database or server script needed'],
    },
    docsGuide: 'ms-vdgs',
  },
  {
    key: 'ms-gamepad',
    heroImage: 'studio/gamepad',
    editable: ['Every button, axis and curve, saved as your own profiles', 'The full source code (MIT licence)'],
    tebex: {
      ident: 'pkg_3248219_7930175',
    },
    slug: 'mikescript-gamepad',
    shortName: 'MikeScript Gamepad',
    kind: 'Joystick app for players',
    tagline: 'Fly and drive in FiveM with a real joystick or HOTAS. Free.',
    summary: 'A free Windows app that shows your stick, throttle and pedals to the game as an Xbox controller. For players, nothing to install on a server.',
    highlights: [
      'Skips the part of the stick GTA V ignores, so aircraft react to small movements',
      'Proportional rudder from your twist or pedals',
      'Guided setup that measures your own stick in about 30 seconds',
      'Click-to-map, with several devices on one virtual controller',
      'Curve editor with a live dot',
      'Lets go of every control if a stick is unplugged',
    ],
    requirements: {
      required: ['Windows 10 or 11', 'ViGEmBus driver (Install.bat sets it up)'],
    },
    docsGuide: 'ms-gamepad',
    changelog: [{ version: '1.0.0', date: 'December 2026', notes: ['First full release.'] }],
  },
  {
    key: 'subscription',
    heroImage: 'studio/subscription',
    tebex: {
      ident: 'pkg_3248219_7472845',
    },
    slug: 'all-scripts-subscription',
    shortName: 'MS All Access',
    kind: 'Monthly subscription',
    tagline: 'The MikeScripts catalogue for one monthly price.',
    highlights: ['Every script listed on this package', 'New releases as they are added to it', 'Yours to use for as long as you are subscribed'],
  },
]
