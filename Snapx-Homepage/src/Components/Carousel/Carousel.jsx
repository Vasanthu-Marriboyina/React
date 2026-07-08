import React from "react";
import "./Carousel.css";

import featured1 from "../../assets/images/featured-01.jpg";
import featured2 from "../../assets/images/featured-02.jpg";
import featured3 from "../../assets/images/featured-03.jpg";

import portfolio2 from "../../assets/images/portfolio-02.jpg";
import portfolio3 from "../../assets/images/portfolio-03.jpg";
import portfolio4 from "../../assets/images/portfolio-04.jpg";
import portfolio5 from "../../assets/images/portfolio-05.jpg";
import portfolio6 from "../../assets/images/portfolio-06.jpg";
import portfolio7 from "../../assets/images/portfolio-07.jpg";

function Carousel() {
  return (
    <div
      id="carouselExample"
      className="carousel slide custom-carousel"
      data-bs-ride="carousel">
      <div className="carousel-inner">

        {/* Slide 1 */}
        <div className="carousel-item active">
          <div className="row">
            <div className="col-md-4">
              <img
                src={featured3}
                className="img-fluid rounded-4 w-100"
                alt="featured-3"
              />
            </div>

            <div className="col-md-4">
              <img
                src={portfolio2}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-2"
              />
            </div>

            <div className="col-md-4">
              <img
                src={featured2}
                className="img-fluid rounded-4 w-100"
                alt="featured-2"
              />
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <div className="row">
            <div className="col-md-4">
              <img
                src={featured1}
                className="img-fluid rounded-4 w-100"
                alt="featured-1"
              />
            </div>

            <div className="col-md-4">
              <img
                src={portfolio7}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-7"
              />
            </div>

            <div className="col-md-4">
              <img
                src={portfolio4}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-4"
              />
            </div>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <div className="row">
            <div className="col-md-4">
              <img
                src={portfolio3}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-3"
              />
            </div>

            <div className="col-md-4">
              <img
                src={portfolio5}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-5"
              />
            </div>

            <div className="col-md-4">
              <img
                src={portfolio6}
                className="img-fluid rounded-4 w-100"
                alt="portfolio-6"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Previous Button */}
      
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* Next Button */}
      <button 
        className="carousel-control-next "
        type="button"
        data-bs-target="#carouselExample"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Carousel;