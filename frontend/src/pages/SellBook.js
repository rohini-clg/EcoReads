import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function SellBook() {

  const [form, setForm] = useState({
    title: "",
    author: "",
    course: "",
    price: "",
    condition: "",
    description: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", form.title);
    data.append("author", form.author);
    data.append("course", form.course);
    data.append("price", form.price);
    data.append("condition", form.condition);
    data.append("description", form.description);
    data.append("image", image);

    try {

      await axios.post(
        "http://localhost:5000/api/books",
        data,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      alert("Book listed successfully!");

      setForm({
        title: "",
        author: "",
        course: "",
        price: "",
        condition: "",
        description: ""
      });

      setImage(null);

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.error ||
        "Error listing book"
      );
    }
  };

  return (

    <div className="container mt-5 mb-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow p-4">

            <h3 className="text-center mb-4">
              Sell Your Book
            </h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="title"
                placeholder="Book Title"
                className="form-control mb-3"
                value={form.title}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="author"
                placeholder="Author"
                className="form-control mb-3"
                value={form.author}
                onChange={handleChange}
                required
              />

              <select
                name="course"
                className="form-select mb-3"
                value={form.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Engineering">Engineering</option>
                <option value="NEET">NEET</option>
                <option value="School">School</option>
                <option value="Novels">Novels</option>
              </select>

              <input
                type="number"
                name="price"
                placeholder="Price"
                className="form-control mb-3"
                value={form.price}
                onChange={handleChange}
                required
              />

              <select
                name="condition"
                className="form-select mb-3"
                value={form.condition}
                onChange={handleChange}
                required
              >
                <option value="">Select Condition</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Used">Used</option>
              </select>

              <textarea
                name="description"
                placeholder="Description"
                className="form-control mb-3"
                rows="4"
                value={form.description}
                onChange={handleChange}
              />

              <input
                type="file"
                className="form-control mb-4"
                onChange={handleFileChange}
                required
              />

              <button
                className="btn btn-success w-100"
                type="submit"
              >
                Sell Book
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>

  );
}

export default SellBook;