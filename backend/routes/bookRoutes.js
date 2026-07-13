const express = require("express");
const router = express.Router();

const Book = require("../models/book");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const User = require("../models/user");
// ================= GET ALL BOOKS =================
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().populate("seller", "name email");
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ================= SEARCH BOOKS =================
router.get("/search/keyword/:keyword", async (req, res) => {
  try {
    const books = await Book.find({
      $or: [
        {
          title: {
            $regex: req.params.keyword,
            $options: "i",
          },
        },
        {
          author: {
            $regex: req.params.keyword,
            $options: "i",
          },
        },
      ],
    });

    res.json(books);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
});

// ================= MY BOOKS =================
router.get("/mybooks", authMiddleware, async (req, res) => {

  try {

    const books = await Book.find({
      seller: req.user.id,
    });

    res.json(books);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});


// ================= DASHBOARD =================
router.get("/dashboard", authMiddleware, async (req, res) => {

  try {

    const books = await Book.find({
      seller: req.user.id,
    }).sort({ createdAt: -1 });

    const totalBooks = books.length;

    const availableBooks = books.filter(
      (book) => book.availability === "Available"
    ).length;

    const soldBooks = books.filter(
      (book) => book.availability === "Sold"
    ).length;

    const user = await User.findById(req.user.id);

    const wishlistCount = user.wishlist.length;

    res.json({
      totalBooks,
      availableBooks,
      soldBooks,
      wishlistCount,
      recentBooks: books.slice(0, 5),
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});



// ================= SINGLE BOOK =================
router.get("/:id", async (req, res) => {

  try {

    const book = await Book.findById(req.params.id)
      .populate("seller", "name email phone");

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.json(book);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

// ================= ADD BOOK =================
router.post(
  "/",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {

    try {

      const newBook = new Book({

        title: req.body.title,
        author: req.body.author,
        course: req.body.course,
        price: req.body.price,
        condition: req.body.condition,
        description: req.body.description,
        availability: "Available",
        seller: req.user.id,
        image: req.file
          ? `/uploads/${req.file.filename}`
          : "",

      });

      const savedBook = await newBook.save();

      res.json(savedBook);

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }

  }
);

// ================= EDIT BOOK =================
router.put("/edit/:id", authMiddleware, async (req, res) => {

  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.json(updatedBook);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

// ================= CHANGE STATUS =================
router.put("/status/:id", authMiddleware, async (req, res) => {

  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    book.availability =
      book.availability === "Available"
        ? "Sold"
        : "Available";

    await book.save();

    res.json(book);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

// ================= DELETE =================
router.delete("/delete/:id", authMiddleware, async (req, res) => {

  try {

    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    await book.deleteOne();

    res.json({
      message: "Book deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

module.exports = router;