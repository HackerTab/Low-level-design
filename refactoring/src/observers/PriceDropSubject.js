export class PriceDropSubject {
  constructor() {
    this.observers = new Set();
  }

  subscribe(observer) {
    if (typeof observer !== "function") {
      throw new Error("Observer must be a callback function");
    }
    this.observers.add(observer);
    return () => this.unsubscribe(observer);
  }

  unsubscribe(observer) {
    this.observers.delete(observer);
  }

  notify(event) {
    for (const observer of this.observers) {
      observer(event);
    }
  }
}