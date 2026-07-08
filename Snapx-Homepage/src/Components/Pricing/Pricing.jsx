import React from "react";
import "./Pricing.css";

import pricing1 from "../../assets/images/pricing-01.jpg";
import pricing2 from "../../assets/images/pricing-02.jpg";
import pricing3 from "../../assets/images/pricing-03.jpg";

function Pricing() {
  return (
    <section className="pricing-section">

      <p className="pricing-heading">
        OUR PRICING
      </p>

      <h2 className="pricing-title">
        Photography <span>Contest Plans</span> And{" "}
        <span>Price Awards</span>
      </h2>

      <div className="footer-cards">

        {/* Card 1 */}

        <div className="foot-card">

          <img src={pricing1} alt="Basic Plan" />

          <h3>Basic Plan</h3>

          <hr />

          <p>
            Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.<br></br>
           
            <span>
                 Necessitatibus perspiciatis quos. <br />
              Digital Photography Awards.
            </span>
          </p>

          <h2>$25 USD</h2>

          <button className="foot-btn">
            Choose This Plan
          </button>

        </div>

        {/* Card 2 */}

        <div className="foot-card">

          <img src={pricing2} alt="Standard Plan" />

          <h3>Standard Plan</h3>

          <hr />

          <p>
            Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit. <br />
            Necessitatibus perspiciatis quos.
            <br />
            <span>
              Digital Photography Awards.
            </span>
          </p>

          <h2>$45 USD</h2>

          <button className="foot-btn">
            Choose This Plan
          </button>

        </div>

        {/* Card 3 */}

        <div className="foot-card">

          <img src={pricing3} alt="Advanced Plan" />

          <h3>Advanced Plan</h3>

          <hr />

          <p>
            Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit. <br />
            Necessitatibus perspiciatis quos.
            <br />
              Digital Photography Awards.
          </p>

          <h2>$85 USD</h2>

          <button className="foot-btn">
            Choose This Plan
          </button>

        </div>

      </div>

    </section>
  );
}

export default Pricing;