import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-text-col">
        <div className="about-text-wrapper">
          <h2 className="about-heading">A KITCHEN BUILT ON FIRE</h2>

          <p className="about-paragraph">
            Masala Yard draws recipes from the Grand Trunk Road corridor —
            Punjab, Delhi, Bengal, Kerala — reworked for a modern Portland
            table. Every curry starts in the tandoor; every spice blend is
            ground in-house daily.
          </p>

          <p className="about-paragraph">
            We keep it simple: seasonal produce, slow-cooked proteins, and a
            family-style format that turns strangers into a shared table.
          </p>
        </div>
      </div>

      <div className="about-image-col">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSe27ZxSTyf9GcMkefdBDJ01NOZbEICMANRLR6346mqC_LyvMFeVLWOqo&s=10"
          alt="Hands placing dough into a wood-fired oven"
          className="about-image"
        />
      </div>
    </section>
  );
};

export default About;
