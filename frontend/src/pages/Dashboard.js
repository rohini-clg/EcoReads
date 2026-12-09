
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

function Dashboard() {

  const [data, setData] = useState(null);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/books/dashboard",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setData(res.data);

    } catch (err) {
      console.log(err);
    }

  };

  if (!data) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border"></div>
      </div>
    );
  }

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container py-5">

      <h2 className="mb-4">
        Welcome, {user?.name} 👋
      </h2>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Total Books</h5>
            <h2>{data.totalBooks}</h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Available</h5>
            <h2 className="text-success">
              {data.availableBooks}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Sold</h5>
            <h2 className="text-danger">
              {data.soldBooks}
            </h2>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow text-center p-3">
            <h5>Wishlist</h5>
            <h2>{data.wishlistCount}</h2>
          </div>
        </div>

      </div>

      <div className="mt-5">

        <h3 className="mb-3">
          Recent Listings
        </h3>

        <div className="table-responsive">

          <table className="table table-bordered align-middle">

            <thead>

              <tr>
                <th>Book</th>
                <th>Price</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              {data.recentBooks.map((book) => (

                <tr key={book._id}>

                  <td>{book.title}</td>

                  <td>₹{book.price}</td>

                  <td>

                    <span
                      className={
                        book.availability === "Available"
                          ? "badge bg-success"
                          : "badge bg-danger"
                      }
                    >
                      {book.availability}
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      <div className="mt-4 d-flex gap-3">

        <Link
          to="/sell"
          className="btn btn-primary"
        >
          Sell New Book
        </Link>

        <Link
          to="/mybooks"
          className="btn btn-outline-dark"
        >
          My Books
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;