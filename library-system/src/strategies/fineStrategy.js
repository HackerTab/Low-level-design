export class StandardFineStrategy {
  calculate(item, daysOverdue) {
    if (daysOverdue <= 0) return 0;
    return Number((daysOverdue * item.getFineRatePerDay()).toFixed(2));
  }
}

export class CappedFineStrategy {
  #maxFine;

  constructor(maxFine = 20) {
    this.#maxFine = maxFine;
  }

  calculate(item, daysOverdue) {
    if (daysOverdue <= 0) return 0;
    const raw = daysOverdue * item.getFineRatePerDay();
    return Number(Math.min(raw, this.#maxFine).toFixed(2));
  }
}