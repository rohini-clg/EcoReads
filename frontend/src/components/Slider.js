
import React from "react";
import "./Slider.css";

function Slider() {
  return (
    <div className="container-fluid p-0">
      <div id="bookSlider" className="carousel slide" data-bs-ride="carousel">

        <div className="carousel-inner">

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1512820790803-83ca734da794"
              className="d-block w-100"
              alt="books"
            />

            <div className="carousel-caption text-start">
              <h2>Trending Books</h2>
              <p>Find the most popular books from students</p>
              <button className="btn btn-primary">Explore Now</button>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
              className="d-block w-100"
              alt="books"
            />

            <div className="carousel-caption text-start">
              <h2>Best Seller Books</h2>
              <p>Top rated books at affordable prices</p>
              <button className="btn btn-primary">Browse Books</button>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://images.unsplash.com/photo-1516979187457-637abb4f9353"
              className="d-block w-100"
              alt="books"
            />

            <div className="carousel-caption text-start">
              <h2>Second Hand Books</h2>
              <p>Save money by buying used books</p>
              <button className="btn btn-primary">Start Shopping</button>
            </div>
          </div>

        </div>

        {/* Previous Button */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#bookSlider"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* Next Button */}
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#bookSlider"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
    </div>
  );
}

export default Slider;