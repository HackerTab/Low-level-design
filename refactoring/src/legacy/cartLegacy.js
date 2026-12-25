// v0-legacy reference: intentionally messy implementation for comparison.
export function checkoutLegacy(items, discType, discVal, alertUser) {
  let sub = 0;
  let unusedTmp = 999;
  for (let i = 0; i < items.length; i++) {
    sub = sub + items[i].p * items[i].q;
  }
  let afterDisc = sub;
  if (discType === "pct") {
    afterDisc = sub - sub * discVal;
  } else if (discType === "flat") {
    afterDisc = Math.max(0, sub - discVal);
  }
  const tax = afterDisc * 0.1;
  const total = afterDisc + tax;
  if (alertUser) {
    console.log("LEGACY ALERT: total is " + total + " unused=" + unusedTmp);
  }
  return total;
}