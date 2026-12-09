
import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";
import { toast } from "react-toastify";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/auth/wishlist",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setWishlist(res.data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border"></div>
      </div>
    );
  }

  return (
    <div className="container py-5">

      <h2 className="fw-bold mb-4">
         My Wishlist
      </h2>

      {wishlist.length === 0 ? (

        <div className="text-center mt-5">
          <h4>Your wishlist is empty.</h4>
        </div>

      ) : (

        <div className="row g-4">

          {wishlist.map((book) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={book._id}
            >
              <BookCard book={book} />
            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Wishlist;