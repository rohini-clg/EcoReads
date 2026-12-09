
import { useEffect, useState } from "react";
import axios from "axios";
import Slider from "../components/Slider";
import HeroSection from "../components/HeroSection";
import Features from "../components/Features";
import Stats from "../components/Stats";
import BookCard from "../components/BookCard";
import "../styles/book.css";
import { toast } from "react-toastify";

function Home({ search, category, sort }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
      alert("Unable to fetch books.");
    } finally {
      setLoading(false);
    }
  };

  // Filter books
  const filteredBooks = books.filter((book) => {
    const keyword = search.toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword);

    const matchesCategory =
      category === "All" ||
      (book.course &&
        book.course.toLowerCase() === category.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  // Sort books
  let sortedBooks = [...filteredBooks];

  if (sort === "low") {
    sortedBooks.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    sortedBooks.sort((a, b) => b.price - a.price);
  }

  if (sort === "new") {
    sortedBooks.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
  }

  return (
    <>
      {/* Slider */}
      <Slider />

      {/* Hero Section */}
      <HeroSection />

      {/* Features */}
      <Features />

      {/* Statistics */}
      <Stats />

      {/* Books Section */}
      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">

          <div>
            <h2 className="fw-bold mb-1">
              Second-Hand Books
            </h2>

            <p className="text-muted">
              Buy and sell affordable books with students.
            </p>
          </div>

          <button
            className="btn btn-outline-primary"
            onClick={fetchBooks}
          >
            Refresh
          </button>

        </div>

        {loading ? (

          <div className="text-center mt-5">

            <div className="spinner-border text-primary"></div>

            <h5 className="mt-3">
              Loading books...
            </h5>

          </div>

        ) : sortedBooks.length === 0 ? (

          <div className="text-center mt-5">

            <h4>No matching books found.</h4>

            <p className="text-muted">
              Try another search keyword.
            </p>

          </div>

        ) : (

          <div className="row g-4">

            {sortedBooks.map((book) => (

              <div
                key={book._id}
                className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
              >
                <BookCard book={book} />
              </div>

            ))}

          </div>

        )}

      </div>
    </>
  );
}

export default Home;