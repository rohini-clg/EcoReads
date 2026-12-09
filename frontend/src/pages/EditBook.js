
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    course: "",
    price: "",
    condition: "",
    description: "",
  });

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/books/${id}`
      );

      setBook({
        title: res.data.title || "",
        author: res.data.author || "",
        course: res.data.course || "",
        price: res.data.price || "",
        condition: res.data.condition || "",
        description: res.data.description || "",
      });
    } catch (err) {
      console.log(err);
      alert("Unable to load book.");
    }
  };

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/books/edit/${id}`,
        book,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      toast.success("Book updated successfully.");
      navigate("/mybooks");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Unable to update book.");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Edit Book
            </h2>

            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">
                  Book Title
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={book.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Author
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="author"
                  value={book.author}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Course
                </label>

                <input
                  type="text"
                  className="form-control"
                  name="course"
                  value={book.course}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Price (₹)
                </label>

                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={book.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Condition
                </label>

                <select
                  className="form-select"
                  name="condition"
                  value={book.condition}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Condition</option>
                  <option value="Like New">Like New</option>
                  <option value="Good">Good</option>
                  <option value="Used">Used</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  className="form-control"
                  rows="4"
                  name="description"
                  value={book.description}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button
                className="btn btn-success w-100"
                type="submit"
              >
                Update Book
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}

export default EditBook;