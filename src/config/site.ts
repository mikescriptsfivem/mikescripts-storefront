import type { StoreCategory } from '../lib/catalog'
import type { MediaId } from './media'

/**
 * Site-wide settings. This is the main file to edit for links, homepage content and FAQ answers.
 * Text fields support [link text](https://example.com) links and `inline code`.
 * Links starting with "/" stay inside the storefront.
 */

export interface SiteLinks {
  discord: string
  documentation: string
  refundPolicy: string
  tebexTerms: string
  tebexPrivacy: string
  tebexImpressum: string
  cfxPortal: string
}

/** Leave a link empty ('') to hide every button that would use it. */
const links: SiteLinks = {
  /** Discord invite. Empty ('') hides all Discord buttons. */
  discord: 'https://discord.gg/CY4sPAfy6g',
  /** Optional external documentation site. The built-in /docs pages are always available. */
  documentation: '',
  /** Optional: your own refund policy page. Leave empty to rely on Tebex's checkout terms. */
  refundPolicy: '',
  /** Tebex is the reseller and merchant of record; these are its buyer-facing legal pages. */
  tebexTerms: 'https://checkout.tebex.io/terms',
  tebexPrivacy: 'https://checkout.tebex.io/privacy',
  tebexImpressum: 'https://checkout.tebex.io/impressum',
  cfxPortal: 'https://portal.cfx.re',
}

/** A panel in the homepage hero that opens a category. */
export interface Department {
  /** Category slug from `categories` below. */
  category: string
  /** \n starts a new line. */
  title: string
  image: MediaId
  /** CSS object-position, so the subject stays in the narrow panel. */
  position: string
}

/** The next release, shown on the homepage before it is on Tebex. */
export interface ComingSoon {
  title: string
  text: string
  image: MediaId
}

/** Only add genuine reviews you have permission to publish. */
export interface Review {
  quote: string
  author: string
  server?: string
  /** Product keys the review is about; it also shows on those product pages. */
  products?: string[]
}

export interface FaqItem {
  question: string
  /** Paragraphs. Supports [links](/docs) and `code`. */
  answer: string[]
}

const supportAnswer: string[] = [
  `Join the [MikeScripts Discord](${links.discord}) for installation help, bug reports and update announcements.`,
  'Please include your server framework, the script version and any errors from the F8 or server console.',
]

export const site = {
  name: 'MikeScripts',
  description: 'FiveM scripts, working vehicles and walk-in buildings for serious roleplay servers: police, towing, fire, aviation and more.',
  links,
  hero: {
    headline: `Give your city
something
to do.`,
    text: 'Working vehicles, walk-in buildings and full job systems for FiveM roleplay servers.',
  },
  /** Homepage hero panels, left to right. Each opens a category. */
  departments: [
    {
      category: 'police-emergency',
      title: `Police
& fire`,
      image: 'store/police-heli',
      position: '22% center',
    },
    {
      category: 'vehicles',
      title: 'Towing',
      image: 'store/wrecker',
      position: '47% center',
    },
    {
      category: 'buildings',
      title: 'Buildings',
      image: 'store/tower-night',
      position: '50% center',
    },
    {
      category: 'aviation',
      title: 'Aviation',
      image: 'ms8000/night-boarding',
      position: '30% center',
    },
  ] satisfies Department[] as Department[],
  /** Large homepage section for one product. Hidden unless it is live on Tebex. */
  /** Large homepage section for one product. Hidden unless it is live on Tebex. */
  spotlight: {
    productKey: 'ms-rollback',
    image: 'store/rollback-loading' satisfies MediaId as MediaId,
    headline: `Load it.
Strap it.
Haul it.`,
  },
  /** Homepage section for work that is not on Tebex yet. Set to null to hide it. */
  comingSoon: {
    title: 'MS320',
    text: 'A walk-in airliner with opening doors, a full cabin and a working flight deck. It is still being tested, so there is no date or price yet.',
    image: 'studio/ms320',
  } as ComingSoon | null,
  subscription: {
    productKey: 'subscription',
    slug: 'all-scripts-subscription',
    includes: ['ms-flightsim', 'ms-hwywrk', 'ms8000', 'ms-fire', 'ms-helipol', 'ms145', 'ms-rollback', 'ms-atc-tower', 'ms-balloon'],
    period: 'month',
  },
  /** Storefront categories by product key. Anything not listed goes under "Other scripts"; empty groups are hidden. */
  categories: [
    {
      name: 'Police & Emergency',
      slug: 'police-emergency',
      products: ['ms145', 'ms-helipol', 'ms-fire'],
    },
    {
      name: 'Vehicles & Towing',
      slug: 'vehicles',
      products: ['ms-rollback', 'ms-hwywrk'],
    },
    {
      name: 'Buildings & Maps',
      slug: 'buildings',
      products: ['ms-atc-tower'],
    },
    {
      name: 'Aviation',
      slug: 'aviation',
      products: ['ms-flightsim', 'ms8000', 'ms-vdgs', 'ms-balloon'],
    },
    {
      name: 'Apps for Players',
      slug: 'apps',
      products: ['ms-gamepad'],
    },
    {
      name: 'Subscription',
      slug: 'subscription',
      products: ['subscription'],
    },
  ] satisfies StoreCategory[] as StoreCategory[],
  reviews: [
    {
      quote: 'Well optimized with clean resmon even on a full server.',
      author: 'Fred Woot',
      server: 'DOJQC',
      products: ['ms-flightsim', 'ms-helipol'],
    },
    {
      quote: 'He is willing to work with you and even add suggestions along the way.',
      author: 'Tanner',
      server: 'Neon Harbor RP',
      products: ['ms-flightsim'],
    },
    {
      quote: 'The rappel works as intended and the camera is super realistic!',
      author: 'Irvin',
      products: ['ms-helipol'],
    },
    {
      quote: 'Everything feels like it was designed with real server use in mind.',
      author: 'Ghost',
      server: 'FANTASMARP',
    },
  ] satisfies Review[] as Review[],
  faq: [
    {
      question: 'How do I purchase a script?',
      answer: [
        'Add a script to your basket. Tebex will ask you to log in with your Cfx.re account first: this is the account the script is delivered to.',
        'Then continue to Tebex’s secure checkout to pay. Payment details are entered on Tebex, never on this website.',
      ],
    },
    {
      question: 'What do I get with the subscription?',
      answer: [
        'The [All Scripts Subscription](/scripts/all-scripts-subscription) gives you access to the scripts listed on its package for as long as you are subscribed. New releases are included as they are added to it.',
        'It is billed through Tebex. Check the package page for the current price and exactly what is included.',
      ],
    },
    {
      question: 'How do I access my purchased scripts?',
      answer: [
        `FiveM resources are granted to the Cfx.re account you logged in with. Sign in to the [Cfx.re Portal](${links.cfxPortal}) and download the script from your granted assets.`,
        'Tebex also emails a receipt for every order.',
      ],
    },
    {
      question: 'How do I install a script, and will it work on my server?',
      answer: [
        'Each script page lists its requirements and supported frameworks. Step-by-step setup for each script is in the [installation guides](/docs).',
        'Escrow-protected resources only start on servers whose license key belongs to the Cfx.re account that owns the script.',
      ],
    },
    {
      question: 'How do updates work?',
      answer: [
        'Updates are published to the same Cfx.re asset, so you can download the latest version from the Cfx.re Portal at any time.',
        'Back up any configuration files you have edited before replacing a resource folder.',
      ],
    },
    {
      question: 'Where can I get support?',
      answer: supportAnswer,
    },
    {
      question: 'What is the refund policy?',
      answer: [
        `Purchases are sold and processed by Tebex Limited, the reseller and merchant of record for this store. Refunds are handled under [Tebex’s checkout terms](${links.tebexTerms}).`,
      ],
    },
  ] satisfies FaqItem[] as FaqItem[],
} as const
