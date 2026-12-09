
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    course: "",
    price: "",
    condition: "",
    description: ""
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/books/add",
        book,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      toast.success("Book Added Successfully 🎉");
      console.log(res.data);

    } catch (error) {
  console.log(error.response);
  alert(error.response?.data?.message || "Error adding book");
}
  }

  return (
    <div>
      <h2>Add a Book</h2>

      <form onSubmit={handleSubmit}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <input name="author" placeholder="Author" onChange={handleChange} required />
        <input name="course" placeholder="Course (JEE/NEET)" onChange={handleChange} required />
        <input name="price" placeholder="Price" type="number" onChange={handleChange} required />
        <input name="condition" placeholder="Condition" onChange={handleChange} required />
        <textarea name="description" placeholder="Description" onChange={handleChange} />

        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default AddBook;
