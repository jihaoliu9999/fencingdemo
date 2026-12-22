/**
 * Representative photography, all CC BY 2.0 via the Open Images dataset.
 * None of it shows Fenceaholic work. Swap in real project photos by replacing
 * the files in /public/images and the entries here.
 */
export interface PhotoInfo {
  width: number
  height: number
  alt: string
  title: string
  author: string
  authorUrl: string
  sourceUrl: string
}

export const photos = {
  'garden-gate': {
    width: 1024,
    height: 686,
    alt: "Tall wood fence with a gate behind evergreens and black-eyed Susans",
    title: "Backyard plantings",
    author: "7282451@N02",
    authorUrl: "https://www.flickr.com/people/7282451@N02/",
    sourceUrl: "https://www.flickr.com/photos/7282451@N02/4193339062",
  },
  'new-build': {
    width: 1024,
    height: 682,
    alt: "New pine shadowbox fence behind suburban homes with vinyl siding",
    title: "z08",
    author: "klif",
    authorUrl: "https://www.flickr.com/people/klif/",
    sourceUrl: "https://www.flickr.com/photos/klif/3513597059/",
  },
  'dog-yard': {
    width: 1024,
    height: 683,
    alt: "Brown spaniel leaping across a fenced back lawn",
    title: "22/30 Sage the show jumper (30 days of sage)",
    author: "philhearing",
    authorUrl: "https://www.flickr.com/people/philhearing/",
    sourceUrl: "https://www.flickr.com/photos/philhearing/12171824525",
  },
  'picket-beds': {
    width: 1024,
    height: 682,
    alt: "White picket fence behind two raised garden beds",
    title: "raised bed garden",
    author: "suburbandollar",
    authorUrl: "https://www.flickr.com/people/suburbandollar/",
    sourceUrl: "https://www.flickr.com/photos/suburbandollar/3449406146",
  },
  'aluminum-gate': {
    width: 1024,
    height: 769,
    alt: "Bronze metal gate and post opening onto a side yard",
    title: "Housing search",
    author: "mllerustad",
    authorUrl: "https://www.flickr.com/people/mllerustad/",
    sourceUrl: "https://www.flickr.com/photos/mllerustad/20130944478",
  },
  'crossbuck': {
    width: 1024,
    height: 682,
    alt: "White crossbuck fence crossing a pasture below wooded hills in fall",
    title: "02/365 - 10/12/09: Colors and Fences",
    author: "billbooz",
    authorUrl: "https://www.flickr.com/people/billbooz/",
    sourceUrl: "https://www.flickr.com/photos/billbooz/4008676296",
  },
  'paddock': {
    width: 1004,
    height: 711,
    alt: "Dark four-board fence running past a field and an old cabin",
    title: "Dukes of Hazzard Farm House",
    author: "26439936@N00",
    authorUrl: "https://www.flickr.com/people/26439936@N00/",
    sourceUrl: "https://www.flickr.com/photos/26439936@N00/458205625",
  },
  'split-rail': {
    width: 1024,
    height: 768,
    alt: "Two-rail split-rail fence along a meadow edge",
    title: "Buck Lake County Park, Hansville, Washington",
    author: "pollypeterson",
    authorUrl: "https://www.flickr.com/people/pollypeterson/",
    sourceUrl: "https://www.flickr.com/photos/pollypeterson/5947545377/",
  },
  'chain-link': {
    width: 1024,
    height: 683,
    alt: "Close view of chain-link mesh with a lawn and house beyond",
    title: "Imprisoned",
    author: "daralm",
    authorUrl: "https://www.flickr.com/people/daralm/",
    sourceUrl: "https://www.flickr.com/photos/101560046@N08/19214346958",
  },
  'courtyard-gate': {
    width: 1024,
    height: 768,
    alt: "Double wood gate with iron strap hinges beside a paved patio",
    title: "The fence",
    author: "tristanf",
    authorUrl: "https://www.flickr.com/people/tristanf/",
    sourceUrl: "https://www.flickr.com/photos/tristanf/564193917",
  },
  'warm-boards': {
    width: 1024,
    height: 683,
    alt: "Close view of oiled vertical wood boards",
    title: "2010_2303 - Wood Textures_5",
    author: "benhosking",
    authorUrl: "https://www.flickr.com/people/benhosking/",
    sourceUrl: "https://www.flickr.com/photos/benhosking/4455687333",
  },
  'warehouse': {
    width: 1024,
    height: 678,
    alt: "Stacks of cut lumber by an open loading door",
    title: "SIDES nad a wee scrap 15GD6208",
    author: "gwd4",
    authorUrl: "https://www.flickr.com/people/gwd4/",
    sourceUrl: "https://www.flickr.com/photos/gwd4/16692006088",
  },
  'timber-shop': {
    width: 1024,
    height: 768,
    alt: "Squared timbers clamped together in a workshop",
    title: "IMG_6474",
    author: "deddenkeizer",
    authorUrl: "https://www.flickr.com/people/deddenkeizer/",
    sourceUrl: "https://www.flickr.com/photos/deddenkeizer/18903867036",
  },
  'dog-ear': {
    width: 1024,
    height: 768,
    alt: "Weathered cedar picket fence at the edge of a lawn",
    title: "Paulownia Tomentosa Sapling",
    author: "45928690@N05",
    authorUrl: "https://www.flickr.com/people/45928690@N05/",
    sourceUrl: "https://www.flickr.com/photos/45928690@N05/4613224290",
  },
  'privacy-garden': {
    width: 1024,
    height: 681,
    alt: "Enclosed garden with a tall privacy fence and stone edging",
    title: "Overall progress on a Garden for the Buddha, mist coming in like a cloud, fence details painted, lawn growing in, Seattle, Washington, USA",
    author: "wonderlane",
    authorUrl: "https://www.flickr.com/people/wonderlane/",
    sourceUrl: "https://www.flickr.com/photos/wonderlane/8005433892",
  },
} satisfies Record<string, PhotoInfo>

export type PhotoKey = keyof typeof photos
