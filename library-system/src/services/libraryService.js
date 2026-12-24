import { EventBus } from "../utils/eventEmitter.js";
import { ItemFactory } from "../factories/itemFactory.js";
import { StandardFineStrategy } from "../strategies/fineStrategy.js";

const MS_PER_DAY = 86_400_000;

export class LibraryService {
  #items = new Map();
  #events;
  #fineStrategy;
  #itemFactory;
  #clock;

  constructor({
    events = new EventBus(),
    fineStrategy = new StandardFineStrategy(),
    itemFactory = new ItemFactory(),
    clock = () => new Date(),
  } = {}) {
    this.#events = events;
    this.#fineStrategy = fineStrategy;
    this.#itemFactory = itemFactory;
    this.#clock = clock;
  }

  addItem(type, data) {
    const item = this.#itemFactory.create(type, data);
    this.#items.set(item.id, item);
    return item;
  }

  borrowItem(itemId, borrowerId) {
    const item = this.#getItemOrThrow(itemId);
    if (item.status !== "available") {
      throw new Error(`Item "${item.title}" is not available`);
    }

    const now = this.#clock();
    const dueDate = new Date(now.getTime() + item.loanDays * MS_PER_DAY);

    item.status = "borrowed";
    item.borrowerId = borrowerId;
    item.dueDate = dueDate;

    this.#events.emit("item:borrowed", { item, borrowerId, dueDate });
    return item;
  }

  returnItem(itemId) {
    const item = this.#getItemOrThrow(itemId);
    if (item.status !== "borrowed") {
      throw new Error(`Item "${item.title}" is not currently borrowed`);
    }

    const now = this.#clock();
    const daysOverdue = Math.max(0, Math.ceil((now - item.dueDate) / MS_PER_DAY));
    const fine = this.#fineStrategy.calculate(item, daysOverdue);

    item.status = "available";
    item.borrowerId = null;
    item.dueDate = null;

    this.#events.emit("item:returned", { item, daysOverdue, fine });
    return { item, daysOverdue, fine };
  }

  #getItemOrThrow(itemId) {
    const item = this.#items.get(itemId);
    if (!item) throw new Error(`Item not found: ${itemId}`);
    return item;
  }
}