/**
 * Every price on the site. Change a number here and the product pages,
 * estimator, price list and quote totals all follow.
 * US dollars, before sales tax.
 */
export const pricing = {
  /** White PVC privacy fence, 6 ft high × 8 ft wide. */
  privacy: {
    /** Panel, post and cap together. */
    completeSet: 129.55,
    panelKit: 96.4,
    post: 54.75,
    postCap: 28.4,
  },
  /** Privacy gates, 6 ft high, hinges included. Keyed by width in feet. */
  privacyGate: { 4: 194.15, 5: 211.15 } as Record<number, number>,
  gateLatch: 41.99,
  gatePostInsert: 75.99,

  /** Installation, per foot. The whole run is charged at one rate. */
  installation: {
    standardRate: 12,
    longRunRate: 10,
    /** Runs longer than this many feet get `longRunRate`. */
    longRunOver: 250,
  },
}

export const installationRate = (feet: number) =>
  feet > pricing.installation.longRunOver ? pricing.installation.longRunRate : pricing.installation.standardRate

/** The parts list shown on the products page. */
export const partsList: { item: string; detail: string; price: number }[] = [
  { item: 'Complete fence set', detail: 'Panel kit, post and cap', price: pricing.privacy.completeSet },
  { item: 'Fence panel kit', detail: '6 ft high × 8 ft wide', price: pricing.privacy.panelKit },
  { item: 'Post', detail: '5 in × 5 in × 96 in', price: pricing.privacy.post },
  { item: 'Post cap', detail: '5 in × 5 in', price: pricing.privacy.postCap },
  { item: 'Gate, 4 ft wide', detail: '6 ft high, hinges included', price: pricing.privacyGate[4] },
  { item: 'Gate, 5 ft wide', detail: '6 ft high, hinges included', price: pricing.privacyGate[5] },
  { item: 'Gate latch', detail: 'Sold separately from the gate', price: pricing.gateLatch },
  { item: 'Aluminum insert', detail: 'Reinforces a gate post', price: pricing.gatePostInsert },
]
