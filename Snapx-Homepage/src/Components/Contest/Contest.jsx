import React from "react";
import "./Contest.css";

import closed1 from "../../assets/images/closed-01.jpg";
import closed2 from "../../assets/images/closed-02.jpg";
import closed3 from "../../assets/images/closed-03.jpg";

function Contest() {
  return (
    <>
      <section className="contest_container">

        <p className="contest_heading">
          CLOSED PHOTOGRAPHY CONTESTS
        </p>

        <h3 className="contest_title">
          Previous Contests <span>With Handpicked</span> Winners
        </h3>

        <div id="contest_cards">

          {/* Card 1 */}

          <div className="contest_card">

            <img
              src={closed2}
              alt="contest"
              className="contest_image"
            />

            <div className="contest_inner">

              <div className="participants">

                <h4>96 Participants</h4>

                <p>Number Of Artists</p>

              </div>

              <div className="participants">

                <h4>410 Pictures</h4>

                <p>Submitted Pics</p>

              </div>

            </div>

          </div>

          {/* Card 2 */}

          <div className="contest_card">

            <img
              src={closed3}
              alt="contest"
              className="contest_image"
            />

            <div className="contest_inner">

              <div className="participants">

                <h4>74 Participants</h4>

                <p>Number Of Artists</p>

              </div>

              <div className="participants">

                <h4>284 Pictures</h4>

                <p>Submitted Pics</p>

              </div>

            </div>

          </div>

          {/* Card 3 */}

          <div className="contest_card">

            <img
              src={closed1}
              alt="contest"
              className="contest_image"
            />

            <div className="contest_inner">

              <div className="participants">

                <h4>88 Participants</h4>

                <p>Number Of Artists</p>

              </div>

              <div className="participants">

                <h4>320 Pictures</h4>

                <p>Submitted Pics</p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <button className="contest_btn">
        Browse Open Contest
      </button>
    </>
  );
}

export default Contest;