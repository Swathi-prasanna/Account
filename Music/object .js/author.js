const book = {
  title: "JavaScript Basics",
  author: "John Doe",
  rating: 4.2,

  describe() {
    console.log(`Book by an author named as ${this.author}`);
  }
};

book.rating = 4.8;

console.log(book);
book.describe();