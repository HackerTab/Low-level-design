const BOOK_STATUS = Object.freeze({
  AVAILABLE: "AVAILABLE",
  ISSUED: "ISSUED",
});

class Book {
  constructor(bookId, title, status = BOOK_STATUS.AVAILABLE) {
    this.bookId = bookId;
    this.title = title;
    this.status = status;
  }

  issue() {
    if (this.status !== BOOK_STATUS.AVAILABLE) {
      throw new Error("Book is not available");
    }
    this.status = BOOK_STATUS.ISSUED;
  }

  returnBook() {
    this.status = BOOK_STATUS.AVAILABLE;
  }
}

class Loan {
  constructor(loanId, book, memberId, dueDate, returnedDate = null) {
    this.loanId = loanId;
    this.book = book;
    this.memberId = memberId;
    this.dueDate = dueDate;
    this.returnedDate = returnedDate;
  }

  completeReturn(returnDate, dailyFine = 1) {
    this.returnedDate = returnDate;
    this.book.returnBook();

    const msPerDay = 1000 * 60 * 60 * 24;
    const overdueDays = Math.max(
      0,
      Math.floor((returnDate - this.dueDate) / msPerDay)
    );

    return overdueDays * dailyFine;
  }
}

function issueBook(loanId, book, memberId, loanDays = 14) {
  book.issue();
  const dueDate = new Date(Date.now() + loanDays * 24 * 60 * 60 * 1000);
  return new Loan(loanId, book, memberId, dueDate);
}

// Example usage
const book = new Book("B1", "Clean Code");
const loan = issueBook("L1", book, "M1");
const fine = loan.completeReturn(new Date(Date.now() + 16 * 24 * 60 * 60 * 1000));
console.log({ status: book.status, fine });