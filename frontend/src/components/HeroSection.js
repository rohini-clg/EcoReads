import { Link } from "react-router-dom";

function HeroSection() {

  return (

    <div
      className="container-fluid bg-primary text-white py-5"
      style={{
        background:
          "linear-gradient(135deg,#0d6efd,#4f9dfd)"
      }}
    >

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-6">

            <h1 className="display-4 fw-bold">

              Buy & Sell

              <br />

              Second-Hand Books

            </h1>

            <p className="lead mt-3">

              Save money, reduce waste and help students
              by buying and selling used books.

            </p>

            <div className="mt-4">

              <Link
                to="/"
                className="btn btn-light btn-lg me-3"
              >
                Browse Books
              </Link>

              <Link
                to="/sell"
                className="btn btn-outline-light btn-lg"
              >
                Sell Book
              </Link>

            </div>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
              alt="Books"
              style={{
                width: "320px"
              }}
            />

          </div>

        </div>

      </div>

    </div>

  );

}

export default HeroSection;