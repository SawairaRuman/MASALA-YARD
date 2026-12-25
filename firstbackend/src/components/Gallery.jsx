import React, { useEffect, useRef } from "react";
import "./Gallery.css";

const Gallery = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll(".gallery-card");
    if (!items) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pop-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="gallery-section" id="gallery" ref={sectionRef}>
      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-heading">THE TABLE</h2>
          <a href="#full-gallery" className="view-gallery-btn">
            View Full Gallery
          </a>
        </div>

        <div className="gallery-bento">
          <div
            className="gallery-card gallery-featured"
            style={{ "--delay": "0s" }}
          >
            <img
              src="https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_118bc53b0a_db98736b3545edb4.png"
              alt="Warm brick-walled dining room interior"
              className="gallery-img"
            />
          </div>

          <div className="gallery-card" style={{ "--delay": "0.1s" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZxooQ8qBAXAUP1Kxu63-I664BWa5mRdO5rMUf7NeEvQ&s=10"
              alt="Assorted chutneys and yogurt dip bowls"
              className="gallery-img"
            />
          </div>

          <div className="gallery-card" style={{ "--delay": "0.2s" }}>
            <img
              src="https://howtofeedaloon.com/wp-content/uploads/2022/07/chocolate-delight-with-bite-out.jpg"
              alt="Chilled mango lassi glass"
              className="gallery-img"
            />
          </div>

          <div className="gallery-card" style={{ "--delay": "0.25s" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiXgG_xYkBYMpY_lxCE2KcLYHvhvhtMzuT6bZ23qyE5995YiS_Ha5tdBU&s=10"
              alt="Traditional Indian dessert cups"
              className="gallery-img"
            />
          </div>

          <div className="gallery-card" style={{ "--delay": "0.35s" }}>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDx4o6l6EIE0mHcFId1z4BZ35DpwDZIjUyUF6B7vYaaJxaEwUeLofO-zY&s=10"
              alt="Chef plating fresh curries in kitchen"
              className="gallery-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
