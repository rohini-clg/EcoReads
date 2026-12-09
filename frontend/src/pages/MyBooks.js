import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function MyBooks() {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyBooks();
  }, []);

  const fetchMyBooks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/books/mybooks",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setBooks(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Unable to fetch books");
    }
  };

  // Dashboard Statistics
  const totalBooks = books.length;

  const availableBooks = books.filter(
    (book) => book.availability === "Available"
  ).length;

  const soldBooks = books.filter(
    (book) => book.availability === "Sold"
  ).length;

  const totalValue = books.reduce(
    (sum, book) => sum + Number(book.price),
    0
  );

  // Delete Book
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/books/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Book deleted successfully");
      fetchMyBooks();

    } catch (err) {
      console.log(err);
      toast.error("Unable to delete book");
    }
  };

  // Change Status
  const handleStatus = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/books/status/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Status updated");
      fetchMyBooks();

    } catch (err) {
      console.log(err);
      toast.error("Unable to update status");
    }
  };

  if (books.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>No books listed yet.</h3>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/sell")}
        >
          Sell Your First Book
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">My Books</h2>

      {/* Dashboard */}
      <div className="row mb-5">

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Total Books</h5>
            <h2 className="text-primary">{totalBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Available</h5>
            <h2 className="text-success">{availableBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Sold</h5>
            <h2 className="text-danger">{soldBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Total Value</h5>
            <h2 className="text-warning">₹{totalValue}</h2>
          </div>
        </div>

      </div>

      <div className="row">

        {books.map((book) => (

          <div className="col-lg-4 col-md-6 mb-4" key={book._id}>

            <div className="card shadow h-100">

              <img
                src={
                  book.image
                    ? `http://localhost:5000${book.image}`
                    : "https://via.placeholder.com/300x220?text=No+Image"
                }
                className="card-img-top"
                alt={book.title}
                style={{
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5>{book.title}</h5>

                <p>
                  <strong>Author:</strong> {book.author}
                </p>

                <p>
                  <strong>Course:</strong> {book.course || "N/A"}
                </p>

                <p>
                  <strong>Condition:</strong> {book.condition}
                </p>

                <p>
                  <strong>Price:</strong> ₹{book.price}
                </p>

                <span
                  className={
                    book.availability === "Available"
                      ? "badge bg-success"
                      : "badge bg-danger"
                  }
                >
                  {book.availability}
                </span>

              </div>

              <div className="card-footer bg-white">

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => navigate(`/edit/${book._id}`)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-info btn-sm me-2"
                  onClick={() => handleStatus(book._id)}
                >
                  {book.availability === "Available"
                    ? "Mark Sold"
                    : "Mark Available"}
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(book._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default MyBooks;