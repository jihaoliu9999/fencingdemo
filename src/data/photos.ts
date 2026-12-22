/**
 * Product photography from the supplier, TY PVC Fence Wholesale (typvcfence.com).
 * It shows the products we sell, not Fenceaholic installations. Confirm permission
 * to reuse it, or replace the files in /public/images with real project photos.
 */
export interface PhotoInfo {
  width: number
  height: number
  alt: string
}

export const photos = {
  'privacy-white': { width: 1200, height: 1200, alt: 'White vinyl privacy fence behind hostas and yellow flowers' },
  'privacy-tan': { width: 1400, height: 856, alt: 'Tan vinyl privacy fence with a matching gate on a lawn' },
  'privacy-grey': { width: 1194, height: 1600, alt: 'Long grey vinyl privacy fence beside a grass strip' },
  'privacy-adobe': { width: 1080, height: 1080, alt: 'Adobe vinyl privacy fence along a side yard' },
  'privacy-yard': { width: 1600, height: 1063, alt: 'White vinyl privacy fence around a back yard with mature trees' },
  'privacy-corner': { width: 1600, height: 1066, alt: 'Vinyl privacy fence following a curved lot line by newer homes' },
  'privacy-street': { width: 1600, height: 770, alt: 'Long white vinyl privacy fence with a gate along a street' },
  'flat-top-homes': { width: 1000, height: 667, alt: 'White flat-top picket fence around a yard behind suburban homes' },
  'flat-top-pool': { width: 1600, height: 970, alt: 'White flat-top picket fence around a pool beside a brick house' },
  'pointed-home': { width: 1151, height: 768, alt: 'White pointed picket fence in front of a large house and trees' },
  'pointed-close': { width: 1600, height: 1067, alt: 'Close view of a white pointed picket fence with shrubs' },
  'ranch-barn': { width: 1000, height: 750, alt: 'White three-rail ranch fence along a lawn with a red barn behind' },
  'ranch-field': { width: 1000, height: 1000, alt: 'White three-rail ranch fence at the edge of a wooded field' },
} satisfies Record<string, PhotoInfo>

export type PhotoKey = keyof typeof photos
