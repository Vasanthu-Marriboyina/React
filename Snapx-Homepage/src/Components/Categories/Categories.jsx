import React from "react";
import "./Categories.css";

import icon1 from "../../assets/images/icon-01.png";
import icon2 from "../../assets/images/icon-02.png";
import icon3 from "../../assets/images/icon-03.png";
import icon4 from "../../assets/images/icon-04.png";

import popular1 from "../../assets/images/popular-01.png";
import popular2 from "../../assets/images/popular-02.png";
import popular3 from "../../assets/images/popular-03.png";
import popular4 from "../../assets/images/popular-04.png";

function Categories() {
  return (
    <>
      <section className="categories">

        <p className="category-title">
          OUR CATEGORIES
        </p>

        <div className="categories-btn">

          <h2>
            Check Out <span>Popular</span> Contest{" "}
            <span>Categories</span>
          </h2>

          <button className="discover-btn">
            Discover All Categories
          </button>

        </div>

      </section>

      <section className="cards-container">

        <div className="caards">

          <div className="cards_inner1">

            <img src={icon1} alt="icon" />

            <div className="cards_inner2">

              <h4>Nature Pic Contest</h4>

              <div className="cards_inner3">

                <p className="number">126</p>

                <p>Available Contests</p>

              </div>

            </div>

          </div>

          <img
            src={popular1}
            className="images"
            alt="Nature"
          />

          <button id="cards_btn">
            Browse Nature Pic Contests
          </button>

        </div>

        <div className="caards">

          <div className="cards_inner1">

            <img src={icon2} alt="icon" />

            <div className="cards_inner2">

              <h4>Random Pic Contest</h4>

              <div className="cards_inner3">

                <p className="number">116</p>

                <p>Available Contests</p>

              </div>

            </div>

          </div>

          <img
            src={popular2}
            className="images"
            alt="Random"
          />

          <button id="cards_btn">
            Browse Random Pic Contests
          </button>

        </div>

        <div className="caards">

          <div className="cards_inner1">

            <img src={icon3} alt="icon" />

            <div className="cards_inner2">

              <h4>Portrait Pic Contest</h4>

              <div className="cards_inner3">

                <p className="number">164</p>

                <p>Available Contests</p>

              </div>

            </div>

          </div>

          <img
            src={popular3}
            className="images"
            alt="Portrait"
          />

          <button id="cards_btn">
            Browse Portrait Pic Contests
          </button>

        </div>

        <div className="caards">

          <div className="cards_inner1">

            <img src={icon4} alt="icon" />

            <div className="cards_inner2">

              <h4>Space Pic Contest</h4>

              <div className="cards_inner3">

                <p className="number">135</p>

                <p>Available Contests</p>

              </div>

            </div>

          </div>

          <img
            src={popular4}
            className="images"
            alt="Space"
          />

          <button id="cards_btn">
            Browse Space Pic Contests
          </button>

        </div>

      </section>
    </>
  );
}

export default Categories;