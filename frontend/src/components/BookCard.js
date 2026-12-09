import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
function BookCard({ book }) {
  const postedDate = new Date(book.createdAt).toLocaleDateString();
  console.log(book.title, book.image);

  const token = localStorage.getItem("token");

  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    if (token) {
      checkWishlist();
    }
  }, []);

  const checkWishlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/wishlist",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const exists = res.data.some(
        (item) => item._id === book._id
      );

      setWishlisted(exists);
    } catch (err) {
      console.log(err);
    }
  };

  const toggleWishlist = async () => {
    if (!token) {
      toast.warning("Please login first.");
      return;
    }

    try {
      if (wishlisted) {
        await axios.delete(
          `http://localhost:5000/api/auth/wishlist/${book._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setWishlisted(false);
      } else {
        await axios.post(
          `http://localhost:5000/api/auth/wishlist/${book._id}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setWishlisted(true);
      }
    } catch (err) {
      console.log(err);
    toast.error("Something went wrong.");
    }
  };

console.log(book);
console.log("Image =", book.image);






  return (
    <div
      className="card h-100 shadow-sm border-0 book-card"
      style={{
        transition: "0.3s",
        borderRadius: "15px",
        overflow: "hidden",
      }}
    >
      <div className="position-relative">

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

        <button
          className="btn position-absolute top-0 end-0 m-2"
          style={{
            background: "white",
            borderRadius: "50%",
            fontSize: "22px",
          }}
          onClick={toggleWishlist}
        >
          {wishlisted ? "❤️" : "🤍"}
        </button>

      </div>

      <div className="card-body d-flex flex-column">

        <div className="d-flex justify-content-between mb-2">

          <span className="badge bg-secondary">
            {book.condition}
          </span>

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

        <h5 className="fw-bold">
          {book.title}
        </h5>

        <p className="text-muted mb-1">
          {book.author}
        </p>

        <p className="small text-primary mb-2">
          {book.course}
        </p>

        <h4 className="text-success fw-bold">
          ₹{book.price}
        </h4>

        <hr />

        <small className="text-muted">
          Seller : {book.seller?.name || "Unknown"}
        </small>

        <small className="text-muted mb-3">
          Posted : {postedDate}
        </small>

        <Link
          to={`/book/${book._id}`}
          className="btn btn-primary mt-auto"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default BookCard;