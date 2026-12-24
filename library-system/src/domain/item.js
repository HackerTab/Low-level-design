import { assertNonEmptyString } from "../utils/id.js";

export class LibraryItem {
  constructor({ id, title, loanDays }) {
    if (new.target === LibraryItem) {
      throw new TypeError("LibraryItem is abstract and cannot be instantiated directly");
    }
    assertNonEmptyString(id, "id");
    assertNonEmptyString(title, "title");

    this.id = id;
    this.title = title;
    this.loanDays = loanDays;
    this.status = "available";
    this.borrowerId = null;
    this.dueDate = null;
  }

  getType() {
    throw new Error("getType() must be implemented by subclass");
  }

  getFineRatePerDay() {
    throw new Error("getFineRatePerDay() must be implemented by subclass");
  }
}

export class Book extends LibraryItem {
  constructor({ id, title, author, loanDays = 14 }) {
    super({ id, title, loanDays });
    assertNonEmptyString(author, "author");
    this.author = author;
  }

  getType() {
    return "book";
  }

  getFineRatePerDay() {
    return 0.5;
  }
}

export class Magazine extends LibraryItem {
  constructor({ id, title, issueNumber, loanDays = 7 }) {
    super({ id, title, loanDays });
    this.issueNumber = issueNumber;
  }

  getType() {
    return "magazine";
  }

  getFineRatePerDay() {
    return 1.0;
  }
}