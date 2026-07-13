
const Book = require("../models/book");

// CREATE BOOK
exports.createBook = async (req, res) => {
  try {
    const { title, author, course, price, condition, description } = req.body;

    const newBook = new Book({
      title,
      author,
      course,
      price,
      condition,
      description,
      seller: req.user.id
    });

    await newBook.save();
    res.status(201).json(newBook);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL BOOKS
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().populate("seller", "_id name");
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE BOOK
exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.seller.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await book.deleteOne();
    res.json({ message: "Book deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
