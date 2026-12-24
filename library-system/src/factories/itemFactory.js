import { Book, Magazine } from "../domain/item.js";
import { createId } from "../utils/id.js";

export class ItemFactory {
  create(type, data) {
    const id = data.id ?? createId(type);

    switch (type) {
      case "book":
        return new Book({ ...data, id });
      case "magazine":
        return new Magazine({ ...data, id });
      default:
        throw new Error(`Unsupported item type: ${type}`);
    }
  }
}