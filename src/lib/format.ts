const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
/** Dollars and cents. */
export const money = (n: number) => usd.format(n)
export const number = (n: number) => n.toLocaleString('en-US')
export const plural = (n: number, one: string, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`
