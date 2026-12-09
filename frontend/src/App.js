import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SellBook from "./pages/SellBook";
import MyBooks from "./pages/MyBooks";
import BookDetails from "./pages/BookDetails";
import EditBook from "./pages/EditBook";
import AddBook from "./pages/AddBook";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import Dashboard from "./pages/Dashboard";

import PrivateRoute from "./PrivateRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState(""); 

  return (
    <Router>

      <Navbar
  search={search}
  setSearch={setSearch}
  category={category}
  setCategory={setCategory}
  sort={sort}
  setSort={setSort}
/>

      <Routes>

        <Route
          path="/"
          element={
            <Home
             search={search}
             category={category}
             sort={sort}
            />
          }
        />

        <Route path="/book/:id" element={<BookDetails />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/sell"
          element={
            <PrivateRoute>
              <SellBook />
            </PrivateRoute>
          }
        />

        <Route
          path="/mybooks"
          element={
            <PrivateRoute>
              <MyBooks />
            </PrivateRoute>
          }
        />

        <Route
         path="/wishlist"
         element={
        <PrivateRoute>
         <Wishlist />
         </PrivateRoute>
         }
        />
      

      <Route
       path="/profile"
       element={
      <PrivateRoute>
      <Profile />
      </PrivateRoute>
      }
      />



      <Route
       path="/dashboard"
      element={
      <PrivateRoute>
      <Dashboard />
      </PrivateRoute>
      }
      />






        <Route
          path="/edit/:id"
          element={
            <PrivateRoute>
              <EditBook />
            </PrivateRoute>
          }
        />

        <Route
          path="/add"
          element={
            <PrivateRoute>
              <AddBook />
            </PrivateRoute>
          }
        />

        <Route
          path="*"
          element={
            <div className="container text-center mt-5">
              <h1>404</h1>
              <h4>Page Not Found</h4>
            </div>
          }
        />

      </Routes>

      <Footer />

    </Router>
  );
}

export default App;
