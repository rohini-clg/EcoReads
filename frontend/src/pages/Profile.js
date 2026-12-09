
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
function Profile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    role: ""
  });

  const [editing, setEditing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setUser(res.data);

    } catch (err) {
      console.log(err);
      alert("Unable to load profile");
    }
  };

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {

      const res = await axios.put(
        "http://localhost:5000/api/auth/profile",
        {
          name: user.name,
          phone: user.phone,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert(res.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setEditing(false);

    } catch (err) {

      console.log(err);
      alert("Unable to update profile");

    }
  };

  return (
    <div className="container mt-5">

      <div
        className="card shadow mx-auto"
        style={{ maxWidth: "600px" }}
      >

        <div className="card-body p-4">

          <div className="text-center mb-4">

            <img
              src="https://ui-avatars.com/api/?name=User&size=150"
              alt="Profile"
              className="rounded-circle mb-3"
            />

            <h3>{user.name}</h3>

          </div>

          <div className="mb-3">

            <label>Name</label>

            <input
              className="form-control"
              name="name"
              value={user.name}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="mb-3">

            <label>Email</label>

            <input
              className="form-control"
              value={user.email}
              disabled
            />

          </div>

          <div className="mb-3">

            <label>Phone</label>

            <input
              className="form-control"
              name="phone"
              value={user.phone}
              disabled={!editing}
              onChange={handleChange}
            />

          </div>

          <div className="mb-4">

            <label>Role</label>

            <input
              className="form-control"
              value={user.role}
              disabled
            />

          </div>

          {!editing ? (

            <button
              className="btn btn-primary w-100"
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>

          ) : (

            <button
              className="btn btn-success w-100"
              onClick={handleSave}
            >
              Save Changes
            </button>

          )}

        </div>

      </div>

    </div>
  );
}

export default Profile;