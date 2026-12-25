import React, { useState, useEffect } from 'react';
import './TestimonialsAndReserve.css';

const TESTIMONIALS = [
  {
    id: 1,
    quote:
      '“The tandoori salmon is the best thing I’ve had in the Pearl District. Family-style service makes you actually want to linger.”',
    author: 'Priya M.',
    role: 'Pearl District regular',
  },
  {
    id: 2,
    quote:
      '“Finally an Indian spot that takes its gluten-free game seriously. The coconut fish curry is unreal.”',
    author: 'Marcus T.',
    role: 'First-time visitor',
  },
  {
    id: 3,
    quote:
      '“We booked for our anniversary and they made it feel like we were dining at someone’s home. Generous, warm, unforgettable.”',
    author: 'Elena & Sam',
    role: 'Anniversary dinner',
  },
  {
    id: 4,
    quote:
      '“The garlic naan comes straight from the clay oven and the smoked lamb chops are unmatched anywhere in town.”',
    author: 'Devon R.',
    role: 'Weekend regular',
  },
  {
    id: 5,
    quote:
      '“Rich spices without feeling heavy. Every dish felt thoughtfully balanced and the staff treated us like family.”',
    author: 'Ananya K.',
    role: 'Local foodie',
  },
];

const TestimonialsAndReserve = ({ onReserveClick, onOrderClick }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  // Adjust visible card count based on viewport width
  useEffect(() => {
    const updateLayout = () => {
      if (window.innerWidth < 768) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1080) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    updateLayout();
    window.addEventListener('resize', updateLayout);
    return () => window.removeEventListener('resize', updateLayout);
  }, []);

  const maxIndex = Math.max(0, TESTIMONIALS.length - visibleCards);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const displayedTestimonials = TESTIMONIALS.slice(
    startIndex,
    startIndex + visibleCards
  );

  return (
    <section className="my-showcase" id="reserve">
      {/* Testimonials Section */}
      <div className="my-testimonials">
        <h2 className="my-heading">WHAT PEOPLE ARE SAYING</h2>

        <div className="my-carousel-wrapper">
          <div
            className="my-cards-grid"
            style={{
              gridTemplateColumns: `repeat(${visibleCards}, minmax(0, 1fr))`,
            }}
          >
            {displayedTestimonials.map((item) => (
              <article key={item.id} className="my-testimonial-card">
                <p className="my-testimonial-quote">{item.quote}</p>
                <p className="my-testimonial-author">
                  — {item.author} · <span>{item.role}</span>
                </p>
              </article>
            ))}
          </div>

          {/* Edge Carousel Navigation Buttons */}
          <div className="my-carousel-controls">
            <button
              type="button"
              className="my-arrow-btn"
              onClick={handlePrev}
              aria-label="Previous testimonials"
            >
              ‹
            </button>
            <button
              type="button"
              className="my-arrow-btn"
              onClick={handleNext}
              aria-label="Next testimonials"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Reserve a Table CTA Section */}
      <div className="my-reserve">
        <h2 className="my-heading my-heading--large">RESERVE A TABLE</h2>
        <p className="my-reserve-subtitle">
          Walk-ins welcome, but the tandoor books up fast on weekends.
          <br />
          Secure your corner of the family table.
        </p>

        <div className="my-reserve-actions">
          <button
            type="button"
            className="my-btn my-btn--primary"
            onClick={() => onReserveClick?.()}
          >
            Reserve Now
          </button>

          <button
            type="button"
            className="my-btn my-btn--outline"
            onClick={() => onOrderClick?.()}
          >
            Order for Pickup
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsAndReserve;
