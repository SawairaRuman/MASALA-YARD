import React, { useState, useEffect } from "react";
import "./Header.css";

const slides = [
  {
    id: 1,
    tag: "AUTHENTIC INDIAN CUISINE",
    title: "A Symphony of Rich Spices & Heritage",
    subtitle:
      "Experience traditional recipes crafted with hand-roasted spices, slow-cooked curries, and warm hospitality.",
    image:
      "https://media.istockphoto.com/id/544334134/photo/italian-fresh-grocery-border-background.jpg?s=612x612&w=0&k=20&c=lT2Eo0VnT1c6MUbJcleicBbHi-zvz-NMt_oasFywbmk=",
  },
  {
    id: 2,
    tag: "WOOD-FIRED TANDOOR",
    title: "Fresh From Our Clay Oven to Your Table",
    subtitle:
      "Savor smoky kebabs, buttery garlic naan, and signature house marinades grilled to perfection.",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/036/210/130/small/ai-generated-fresh-tomato-salad-healthy-gourmet-vegetarian-meal-generated-by-ai-free-photo.jpg",
  },
  {
    id: 3,
    tag: "EVENING DINING & AMBIENCE",
    title: "Gather Around for Unforgettable Flavors",
    subtitle:
      "Book your evening table for family feasts, celebrations, and handcrafted spiced beverages.",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/048/631/673/small/pizza-ingredients-artfully-arranged-on-a-textured-background-for-culinary-s-free-photo.jpg",
  },
];

const Header = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-slider" id="home">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`hero-slide ${index === currentSlide ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-overlay" />

          <div className="hero-content">
            <span className="hero-tag">{slide.tag}</span>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>

            <div className="hero-actions">
              <a href="#menu" className="btn-primary">
                EXPLORE MENU
              </a>
              <a href="#reserve" className="btn-outline">
                BOOK A TABLE
              </a>
            </div>
          </div>
        </div>
      ))}

      <div className="hero-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );

};




export default Header;




