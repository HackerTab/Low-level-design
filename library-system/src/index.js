import { EventBus } from "./utils/eventEmitter.js";
import { ItemFactory } from "./factories/itemFactory.js";
import { CappedFineStrategy } from "./strategies/fineStrategy.js";
import { registerNotificationObservers } from "./observers/notificationObserver.js";
import { LibraryService } from "./services/libraryService.js";

const events = new EventBus();
registerNotificationObservers(events);

const library = new LibraryService({
  events,
  fineStrategy: new CappedFineStrategy(10),
  itemFactory: new ItemFactory(),
});

const book = library.addItem("book", {
  id: "bk_1",
  title: "Designing Data-Intensive Applications",
  author: "Martin Kleppmann",
});

library.borrowItem(book.id, "member_42");
library.returnItem(book.id);