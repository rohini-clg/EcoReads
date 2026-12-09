import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/books/${id}`
      );
      setBook(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Unable to fetch books.");
    }
  };

  const handleWhatsApp = () => {
    if (!book?.seller?.phone) {
      toast.warning("Seller phone number is not available.");
      return;
    }

    const message = `Hi, I'm interested in your book "${book.title}". Is it still available?`;

    window.open(
      `https://wa.me/${book.seller.phone}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  if (!book) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border text-primary"></div>
        <h5 className="mt-3">Loading book details...</h5>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">

      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="row">

        {/* Image */}
        <div className="col-md-5">

          <div className="card shadow">

            <img
              src={
                book.image
                  ? `http://localhost:5000${book.image}`
                  : "/book.jpg"
              }
              alt={book.title}
              className="card-img-top"
              style={{
                height: "450px",
                objectFit: "cover",
              }}
            />

          </div>

        </div>

        {/* Details */}
        <div className="col-md-7">

          <h2 className="fw-bold">
            {book.title}
          </h2>

          <h5 className="text-muted">
            {book.author}
          </h5>

          <h3 className="text-success mt-3">
            ₹{book.price}
          </h3>

          <div className="mt-3">

            <span className="badge bg-secondary me-2">
              {book.condition}
            </span>

            <span
              className={`badge ${
                book.availability === "Sold"
                  ? "bg-danger"
                  : "bg-success"
              }`}
            >
              {book.availability}
            </span>

          </div>

          <hr />

          <h5>Description</h5>

          <p>
            {book.description || "No description available."}
          </p>

          <hr />

          <h5>Seller Information</h5>

          <p>
            <strong>Name:</strong>{" "}
            {book.seller?.name || "Not Available"}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {book.seller?.email || "Not Available"}
          </p>

          <p>
            <strong>Phone:</strong>{" "}
            {book.seller?.phone || "Not Available"}
          </p>

          <div className="mt-4 d-flex gap-3">

            <button
              className="btn btn-success"
              onClick={handleWhatsApp}
              disabled={!book.seller?.phone}
            >
              WhatsApp Seller
            </button>

            {book.seller?.email && (
              <a
                href={`mailto:${book.seller.email}`}
                className="btn btn-outline-primary"
              >
                Email Seller
              </a>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default BookDetails;