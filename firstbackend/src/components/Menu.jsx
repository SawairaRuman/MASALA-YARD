import React, { useEffect, useRef } from "react";
import "./Menu.css";

const tandoorDishes = [
  {
    id: 1,
    name: "Tandoori Salmon Tikka",
    price: "$24",
    description:
      "Marinated in yogurt and smoked paprika, roasted in the tandoor until charred and flaky.",
    tags: ["GLUTEN-FREE", "MEDIUM HEAT"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgMuV5YfEYSk6bCkMiGbMGdAASzHFiJPiGY3CQ_nXWpc25y_2kCiQrwmVY&s=10",
  },
  {
    id: 2,
    name: "Kerala Coconut Fish Curry",
    price: "$22",
    description:
      "Slow-simmered in toasted coconut milk with mustard seeds, curry leaves, and tamarind.",
    tags: ["GLUTEN-FREE", "MILD HEAT"],
    image:
      "https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_93e565d3c4_0f4c0066b879c3c4.png",
  },
  {
    id: 3,
    name: "Truffle Butter Chicken",
    price: "$21",
    description:
      "Tandoor chicken finished in a spiced tomato cream reduction with a whisper of truffle oil.",
    tags: ["VEGETARIAN OPTION", "MILD HEAT"],
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkwcS7P53a8pv4jLK7vdtJ6Bj65YQ4v3zuYBKW_JxxCBgMNF-rxsktE7g&s=10",
  },
];

const Menu = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".tandoor-card");
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pop-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="menu-wrapper" id="menu" ref={sectionRef}>
      <div className="tandoor-section">
        <div className="tandoor-container">
          <div className="tandoor-header">
            <h2 className="tandoor-heading">FROM THE TANDOOR</h2>
            <a href="#full-menu" className="view-menu-btn">
              View Full Menu
            </a>
          </div>

          <div className="tandoor-grid">
            {tandoorDishes.map((dish, index) => (
              <article
                key={dish.id}
                className="tandoor-card"
                style={{ "--delay": `${index * 0.15}s` }}
              >
                <div className="tandoor-img-box">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="tandoor-img"
                  />
                </div>

                <div className="tandoor-title-row">
                  <h3 className="tandoor-name">{dish.name}</h3>
                  <span className="tandoor-price">{dish.price}</span>
                </div>

                <p className="tandoor-desc">{dish.description}</p>

                <div className="tandoor-tags">
                  {dish.tags.map((tag, idx) => (
                    <span key={idx} className="tandoor-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="dietary-part">
        <div className="dietary-container">
          <hr className="dietary-divider" />
          <h2 className="dietary-heading">DIETARY &amp; ALLERGEN TRANSPARENCY</h2>

          <div className="dietary-grid">
            <div className="dietary-item">
              <div className="dietary-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
                </svg>
              </div>
              <h3 className="dietary-title">Vegetarian</h3>
              <p className="dietary-text">
                Full vegetarian menu with clearly marked plant-forward dishes.
              </p>
            </div>

            <div className="dietary-item">
              <div className="dietary-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M12 22v-9m0 0c0-3.5-2.5-6-6-6 0 3.5 2.5 6 6 6Zm0 0c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="dietary-title">Vegan Options</h3>
              <p className="dietary-text">
                Multiple vegan curries and sides, never an afterthought.
              </p>
            </div>

            <div className="dietary-item">
              <div className="dietary-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21 15 9" />
                  <path
                    d="M9.5 14.5c-1.5-1.5-1.5-4 0-5.5 1.5 1.5 1.5 4 0 5.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M12.5 11.5c-1.5-1.5-1.5-4 0-5.5 1.5 1.5 1.5 4 0 5.5Z"
                    fill="currentColor"
                  />
                  <path
                    d="M15.5 8.5c-1.5-1.5-1.5-4 0-5.5 1.5 1.5 1.5 4 0 5.5Z"
                    fill="currentColor"
                  />
                  <circle cx="17.5" cy="16.5" r="4.5" />
                  <path d="M17.5 14.5v2" />
                  <circle cx="17.5" cy="18.5" r="0.5" fill="currentColor" />
                </svg>
              </div>
              <h3 className="dietary-title">Gluten-Free</h3>
              <p className="dietary-text">
                Clearly labeled GF dishes; rice and millet alternatives available.
              </p>
            </div>

            <div className="dietary-item">
              <div className="dietary-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Zm0 13.35-1.45-1.32C8.4 12.07 7 10.8 7 9.25 7 8 8 7 9.25 7c.71 0 1.39.33 1.84.85L12 8.9l.91-1.05A2.44 2.44 0 0 1 14.75 7C16 7 17 8 17 9.25c0 1.55-1.4 2.82-3.55 4.78L12 15.35Z" />
                </svg>
              </div>
              <h3 className="dietary-title">Allergen Info</h3>
              <p className="dietary-text">
                Full allergen guide on request; ask your server anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
