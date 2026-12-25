import React from "react";
import "./Location.css";

const Location = () => {
  return (
    <section className="location-section" id="location">
      <div className="location-container">
        <div className="location-left">
          <h2 className="location-heading">
            FIND THE
            <br />
            YARD
          </h2>

          <div className="location-dots" />

          <div className="location-details">
            <p className="location-detail-item">
              <span className="detail-label">Address:</span> 214 Trestle Row,
              Portland, OR 97209
            </p>
            <p className="location-detail-item">
              <span className="detail-label">Neighborhood:</span> Pearl District
            </p>
            <p className="location-detail-item">
              <span className="detail-label">Hours:</span> Mon – Thu 5 – 10 PM ·
              Fri – Sat 5 – 11 PM · Sun 4 – 9 PM
            </p>
          </div>

          <div className="location-actions">
            <a
              href="https://google.com"
              target="_blank"
              rel="noreferrer"
              className="location-btn"
            >
              Get Directions
            </a>

            <a href="tel:+15035550194" className="location-btn">
              <svg
                className="phone-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
              </svg>
              Call Restaurant
            </a>
          </div>
        </div>

        <div className="location-right">
          <div className="map-card">
            <span className="map-card-tag">MAP VIEW</span>

            <div className="map-placeholder">
              <p className="map-placeholder-text">
                Interactive map — 214 Trestle Row, Portland, OR 97209
              </p>
            </div>

            <div className="map-info-list">
              <div className="map-info-row">
                <span className="map-info-key">Parking</span>
                <span className="map-info-val">
                  Street + Trestle Row garage
                </span>
              </div>

              <div className="map-info-row">
                <span className="map-info-key">Transit</span>
                <span className="map-info-val">
                  NW 10th &amp; Everett stop, 2 min walk
                </span>
              </div>

              <div className="map-info-row">
                <span className="map-info-key">Accessibility</span>
                <span className="map-info-val">
                  Step-free entrance, accessible restroom
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
