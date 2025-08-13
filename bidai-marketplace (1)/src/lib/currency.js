export function currency(n) {
  return n.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })
}
