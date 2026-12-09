
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert("Registration successful");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (

    <div className="container-fluid bg-light d-flex justify-content-center align-items-center" style={{minHeight:"80vh"}}>

      <div className="card shadow p-4" style={{width:"400px"}}>

        <h3 className="text-center mb-4">Create Account</h3>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="mb-3">
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* PHONE */}
          <div className="mb-3">
            <input
              type="text"
              name="phone"
              className="form-control"
              placeholder="Enter Phone Number (91XXXXXXXXXX)"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn btn-primary w-100 fw-semibold">
            Register
          </button>

        </form>

        <p className="text-center mt-3 mb-0">
          Already have an account?
          <Link to="/login" className="ms-1">
            Login
          </Link>
        </p>

      </div>

    </div>

  );
}

export default Register;