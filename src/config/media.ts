/**
 * Image manifest. Components refer to images by id, never by file path, so artwork can be replaced
 * here (or by overwriting the files in /public/media) without touching any component.
 *
 * Two ways to describe an image:
 *  - `widths`: responsive WebP variants stored as `public/media/<id>-<width>.webp`
 *    (e.g. id "ms8000/engine" with widths [800, 1600] → ms8000/engine-800.webp and ms8000/engine-1600.webp).
 *  - `file`: a single image path relative to /public, e.g. "media/custom/new-banner.jpg".
 * `width`/`height` are the original pixel dimensions (used for layout and aspect ratio).
 *
 * See docs/ASSETS.md for where every image came from and how to add new ones.
 */
export interface MediaAsset {
  alt: string
  widths?: readonly number[]
  file?: string
  width: number
  height: number
}

const GALLERY = [800, 1600] as const
const HERO = [800, 1600, 2400] as const
const render = (alt: string, widths: readonly number[] = GALLERY): MediaAsset => ({ alt, widths, width: 2560, height: 1440 })

const store = (alt: string): MediaAsset => ({ alt, widths: [1280], width: 1280, height: 720 })

/** In-game photo set in the shared MikeScripts studio: same room, same light, no text. One per product. */
const studio = (alt: string): MediaAsset => ({ alt, widths: GALLERY, width: 1920, height: 1080 })

export const media = {
  // Product pictures (docs/ASSETS.md, "Studio set")
  'studio/ms145': studio('MS145 police helicopter in the studio'),
  'studio/helipol': studio('Officer rappelling from a police helicopter'),
  'studio/fire': studio('Firefighter with a clipboard beside a fire alarm panel, pull station, strobe and extinguisher'),
  'studio/hwywrk': studio('MS HwyWrk rotator wrecker in the studio'),
  'studio/rollback': studio('MS Rollback tow truck with its bed lowered to the ground'),
  'studio/atc': studio('LSIA control tower shown as a model on a stand'),
  'studio/flightsim': studio('Pilot beside his plane with a pilot tablet showing an airport diagram and a glass cockpit display'),
  'studio/ms8000': studio('MS8000 business jet in the studio'),
  'studio/balloon': studio('Red and white hot air balloon in the studio'),
  'studio/gamepad': studio('MikeScript Gamepad app on a monitor in the studio'),
  'studio/subscription': studio('Wrecker, business jet, police helicopter and balloon together'),
  'studio/ms320': studio('MS320 airliner in the MikeScripts livery'),

  // Homepage panels and spotlight (in-game stills)
  'store/police-heli': store('MS Helipol police helicopter with its spotlight on'),
  'store/wrecker': store('MS HwyWrk rotator wrecker at work'),
  'store/tower-night': store('LSIA control tower at night'),
  'store/rollback-loading': store('MS Rollback winching a car onto its lowered bed'),
  'store/flightsim-skydivers': {
    alt: 'Skydivers jumping from a plane during an MS FlightSim mission',
    file: 'media/store/flightsim-skydivers.webp',
    width: 705,
    height: 798,
  },

  'store/pilot': {
    alt: 'Airline captain with his arms crossed',
    file: 'media/store/pilot.webp',
    width: 456,
    height: 712,
  },

  // MS8000 (MikeScripts release gallery)
  'ms8000/studio-hero': render('MS8000 business jet in a dark studio, white and gold livery', HERO),
  'ms8000/studio-rear': render('MS8000 from the rear quarter in the Midnight Sapphire livery'),
  'ms8000/studio-profile': render('MS8000 side profile in the Bordeaux livery'),
  'ms8000/studio-front': render('MS8000 head-on view showing the winglets and landing gear'),
  'ms8000/studio-top': render('MS8000 from above in the Onyx and Gold livery'),
  'ms8000/nose-windshield': render('Close-up of the MS8000 nose and four-pane wraparound windshield'),
  'ms8000/airstair-door': render('MS8000 main door open with its built-in airstair'),
  'ms8000/engine': render('Close-up of an MS8000 engine nacelle'),
  'ms8000/tail': render('MS8000 tail fin and engines'),
  'ms8000/night-ramp': render('MS8000 parked on a floodlit ramp at night with the airstair down', HERO),
  'ms8000/night-boarding': render('MS8000 boarding door and airstair at night'),
  'ms8000/cabin-overview': render('MS8000 cabin looking aft from the entry'),
  'ms8000/club': render('MS8000 club section with four leather chairs and tables'),
  'ms8000/conference': render('MS8000 conference and dining section'),
  'ms8000/entertainment-lounge': render('MS8000 entertainment lounge with three-seat divan'),
  'ms8000/lounge-evening': render('MS8000 lounge in evening lighting mode'),
  'ms8000/master-suite': render('MS8000 master suite with double bed'),
  'ms8000/suite-night': render('MS8000 master suite in night lighting mode'),
  'ms8000/galley': render('MS8000 galley with stone counters and cabinetry'),
  'ms8000/entry': render('MS8000 entry area and illuminated wall'),
  'ms8000/flight-deck': render('MS8000 flight deck with yokes and glass cockpit displays'),
  'ms8000/captain-view': render('View from the MS8000 captain seat'),
  'ms8000/six-liveries': render('The six MS8000 luxury liveries side by side'),

  // MS-100 (store renders)
  'ms100/front34': render('MS-100 airliner front three-quarter view in the MikeScripts livery'),
  'ms100/rear34': render('MS-100 airliner rear three-quarter view'),
  'ms100/side': render('MS-100 airliner side profile'),
  'ms100/front': render('MS-100 airliner head-on view'),
  'ms100/rear-high': render('MS-100 airliner seen from above and behind'),
  'ms100/cabin': render('MS-100 passenger cabin with rows of seats'),
  'ms100/apron-aerial': render('MS-100 on the apron surrounded by MS-E ground support vehicles, aerial view', HERO),
  'ms100/apron-front-left': render('MS-100 being serviced by the MS-E fleet, front left view'),
  'ms100/apron-front-right': render('MS-100 being serviced by the MS-E fleet, front right view'),
  'ms100/apron-nose-low': render('MS-100 nose with passenger stairs and service vehicles, low angle'),

  // MS-E ground support fleet (store renders)
  'mse/lineup-apron': render('All eleven MS-E ground support units lined up on an apron', HERO),
  'mse/lineup-front34': render('MS-E ground support fleet lineup, front three-quarter view'),
  'mse/lineup-front': render('MS-E ground support fleet lineup, front view'),
  'mse/tg30': render('MS-E TG-30 aircraft tug'),
  'mse/bl40': render('MS-E BL-40 belt loader'),
  'mse/gp90': render('MS-E GP-90 ground power unit'),
  'mse/hd18': render('MS-E HD-18 fuel truck'),
  'mse/pw15': render('MS-E PW-15 potable water truck'),
  'mse/ls12': render('MS-E LS-12 lavatory service truck'),
  'mse/ct70': render('MS-E CT-70 catering hi-lift'),
  'mse/ps50': render('MS-E PS-50 passenger stairs'),
  'mse/bc25': render('MS-E BC-25 baggage cart'),
  'mse/pd20': render('MS-E PD-20 pallet dolly'),
  'mse/tb20': render('MS-E TB-20 towbar'),

  // MS145 police helicopter (in-game stills and frames)
  'ms145/flying': render('MS145 police helicopter flying over the city'),
  'ms145/helipad': render('MS145 police helicopter parked on a rooftop helipad'),
  'ms145/nose-camera': render('Close-up of the MS145 camera ball and searchlight'),
  'ms145/tactical': render('MS145 with rope bars fitted and a tactical officer beside it'),
  'ms145/cockpit': render('MS145 cockpit with its screens on'),
  'ms145/rescue': render('MS145 with the rescue hoist fitted'),
  'ms145/camera-day': render('MS145 camera view locked onto a red car, normal vision'),
  'ms145/camera-night': render('MS145 camera view following the car in night vision'),
  'ms145/camera-thermal': render('MS145 camera view following the car in thermal'),
  'ms145/rappel': render('Officer stepping out of the MS145 to rappel'),

  // MS320 (in-game stills, not released yet)
  'ms320/nose': render('MS320 airliner in the MikeScripts livery, seen from the nose', HERO),
  'ms320/taxiway': render('MS320 airliner on a taxiway at LSIA'),
  'ms320/engine': render('Close-up of an MS320 engine and wing'),
  'ms320/door': render('MS320 with its front door open'),
  'ms320/cabin': render('MS320 passenger cabin looking aft'),
  'ms320/flying': render('MS320 airliner climbing over the sea'),
  'ms320/cockpit': render('MS320 flight deck lined up on the runway at dusk'),
  'ms320/flight-deck': render('MS320 captain seat with sidestick, pedals, screens and thrust levers'),
  'ms320/turning': render('MS320 airliner banking over the sea at sunset'),
  'ms320/air-montreal': render('MS320 airliner in the Air Montréal livery at sunset'),
  'ms320/sketchy-air': render('MS320 airliner in the black and green Sketchy Air livery at sunset'),
} satisfies Record<string, MediaAsset>

export type MediaId = keyof typeof media

export const brand = {
  logoMark: 'brand/logo-mark.png',
  logoMarkSmall: 'brand/logo-mark-256.png',
  shareImage: 'brand/og-image.jpg',
} as const
