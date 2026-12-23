// --- Observer Pattern ---
class OverdueObserver {
  onBookOverdue(_user, _book, _transaction) {
    throw new Error("Method 'onBookOverdue' must be implemented.");
  }
}

class NotificationService {
  #observers = [];

  subscribe(observer) {
    if (observer && typeof observer.onBookOverdue === "function" && !this.#observers.includes(observer)) {
      this.#observers.push(observer);
    }
  }

  unsubscribe(observer) {
    this.#observers = this.#observers.filter((obs) => obs !== observer);
  }

  notifyOverdue(user, book, transaction) {
    for (const observer of this.#observers) {
      observer.onBookOverdue(user, book, transaction);
    }
  }
}

class ConsoleNotificationObserver extends OverdueObserver {
  onBookOverdue(user, book, transaction) {
    console.log(
      `[OVERDUE ALERT] ${user.name} (${user.role}) -> "${book.title}" (Transaction: ${transaction.transactionId}, Due: ${transaction.dueDate})`
    );
  }
}

// --- User Subsystem ---
class User extends OverdueObserver {
  #id;
  #name;
  #activeLoans = [];

  constructor(id, name) {
    super();
    if (new.target === User) {
      throw new Error("Cannot instantiate abstract class User directly.");
    }
    if (!id || !name) {
      throw new Error("User id and name are required.");
    }
    this.#id = id;
    this.#name = name;
  }

  get id() { return this.#id; }
  get name() { return this.#name; }
  get role() { throw new Error("Abstract getter 'role' must be implemented."); }
  get maxBorrowLimit() { throw new Error("Abstract getter 'maxBorrowLimit' must be implemented."); }
  get loanDays() { throw new Error("Abstract getter 'loanDays' must be implemented."); }

  getActiveLoans() {
    return [...this.#activeLoans];
  }

  addLoan(transaction) {
    this.#activeLoans.push(transaction);
  }

  removeLoan(transaction) {
    this.#activeLoans = this.#activeLoans.filter((tx) => tx !== transaction);
  }

  onBookOverdue(_user, book) {
    console.log(`Dear ${this.#name}, your copy of "${book.title}" is overdue.`);
  }
}

class Student extends User {
  get role() { return "STUDENT"; }
  get maxBorrowLimit() { return 3; }
  get loanDays() { return 14; }
}

class Teacher extends User {
  get role() { return "TEACHER"; }
  get maxBorrowLimit() { return 10; }
  get loanDays() { return 30; }
}

// --- Factory Pattern ---
const UserType = Object.freeze({
  STUDENT: "STUDENT",
  TEACHER: "TEACHER",
});

class UserFactory {
  static createUser(type, id, name) {
    switch (type) {
      case UserType.STUDENT:
        return new Student(id, name);
      case UserType.TEACHER:
        return new Teacher(id, name);
      default:
        throw new Error(`Unsupported user type: ${type}`);
    }
  }
}

// --- Book Subsystem ---
class Book {
  #id;
  #title;
  #author;
  #available = true;

  constructor(id, title, author) {
    if (!id || !title || !author) {
      throw new Error("Book id, title, and author are required.");
    }
    this.#id = id;
    this.#title = title;
    this.#author = author;
  }

  get id() { return this.#id; }
  get title() { return this.#title; }
  get author() { return this.#author; }
  get available() { return this.#available; }

  setAvailable(available) {
    this.#available = Boolean(available);
  }
}

// --- Borrowing Subsystem ---
class BorrowTransaction {
  #transactionId;
  #user;
  #book;
  #borrowDate;
  #dueDate;
  #returnDate = null;
  #overdueFlag = false;

  constructor(transactionId, user, book, borrowDate, loanDays) {
    this.#transactionId = transactionId;
    this.#user = user;
    this.#book = book;
    this.#borrowDate = new Date(borrowDate);

    const due = new Date(this.#borrowDate);
    due.setDate(due.getDate() + loanDays);
    this.#dueDate = due.toISOString().slice(0, 10);
  }

  get transactionId() { return this.#transactionId; }
  get user() { return this.#user; }
  get book() { return this.#book; }
  get dueDate() { return this.#dueDate; }
  get returned() { return this.#returnDate !== null; }

  isOverdue() {
    const today = new Date().toISOString().slice(0, 10);
    return this.#overdueFlag || (!this.returned && today > this.#dueDate);
  }

  setOverdueFlag(overdue) {
    this.#overdueFlag = Boolean(overdue);
  }

  markReturned(date = new Date()) {
    this.#returnDate = new Date(date).toISOString().slice(0, 10);
  }
}

// --- Singleton Pattern ---
class LibrarySystem {
  static #instance = null;

  #users = new Map();
  #books = new Map();
  #transactions = new Map();
  #notificationService = new NotificationService();
  #txCounter = 1;

  constructor() {
    if (LibrarySystem.#instance) {
      return LibrarySystem.#instance;
    }
    this.#notificationService.subscribe(new ConsoleNotificationObserver());
    LibrarySystem.#instance = this;
  }

  static getInstance() {
    if (!LibrarySystem.#instance) {
      LibrarySystem.#instance = new LibrarySystem();
    }
    return LibrarySystem.#instance;
  }

  registerUser(user) {
    this.#users.set(user.id, user);
    this.#notificationService.subscribe(user);
  }

  addBook(book) {
    this.#books.set(book.id, book);
  }

  borrowBook(userId, bookId) {
    const user = this.#users.get(userId);
    const book = this.#books.get(bookId);

    if (!user || !book) {
      throw new Error("Invalid user or book ID.");
    }
    if (!book.available) {
      throw new Error("Book is currently unavailable.");
    }
    if (user.getActiveLoans().length >= user.maxBorrowLimit) {
      throw new Error("User reached borrowing limit.");
    }

    const txId = `TX-${this.#txCounter++}`;
    const tx = new BorrowTransaction(txId, user, book, new Date(), user.loanDays);

    book.setAvailable(false);
    user.addLoan(tx);
    this.#transactions.set(txId, tx);
    return tx;
  }

  returnBook(transactionId) {
    const tx = this.#transactions.get(transactionId);
    if (!tx || tx.returned) {
      throw new Error("Invalid or already returned transaction.");
    }
    tx.markReturned(new Date());
    tx.book.setAvailable(true);
    tx.user.removeLoan(tx);
  }

  getBorrowedBooks() {
    return [...this.#transactions.values()].filter((tx) => !tx.returned);
  }

  setOverdueFlag(transactionId, overdue) {
    const tx = this.#transactions.get(transactionId);
    if (!tx || tx.returned) return;

    tx.setOverdueFlag(overdue);
    if (overdue) {
      this.#notificationService.notifyOverdue(tx.user, tx.book, tx);
    }
  }
}

// --- Demo ---
const library = LibrarySystem.getInstance();

const alice = UserFactory.createUser(UserType.STUDENT, "U1", "Alice");
const drSmith = UserFactory.createUser(UserType.TEACHER, "U2", "Dr. Smith");
library.registerUser(alice);
library.registerUser(drSmith);

library.addBook(new Book("B1", "Clean Architecture", "Robert C. Martin"));
library.addBook(new Book("B2", "Design Patterns", "Gamma et al."));

const tx1 = library.borrowBook("U1", "B1");
library.borrowBook("U2", "B2");

console.log("Active loans:", library.getBorrowedBooks().length);
library.setOverdueFlag(tx1.transactionId, true);

library.returnBook(tx1.transactionId);
console.log("Active loans after return:", library.getBorrowedBooks().length);