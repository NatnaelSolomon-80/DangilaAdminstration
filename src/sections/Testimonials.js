import React, { useState } from "react";
import { FaQuoteLeft, FaQuoteRight, FaStar, FaRegStar } from "react-icons/fa";
import { MdArrowForward, MdArrowBack } from "react-icons/md";
import dangila1 from "../assets/images/p1.jpg";
import dangila2 from "../assets/images/p2.jpg";
import dangila3 from "../assets/images/p3.jpg";
import dangila4 from "../assets/images/p4.jpg";

// Example testimonials data
const initialTestimonials = [
  {
    name: "Amanuel Melaku",
    position: "Business Owner",
    company: "Melaku Trading",
    avatar: dangila1,
    text:
      "Dangila Administration transformed our workflow. The team is professional and responsive!",
    rating: 5,
  },
  {
    name: "Tigist Assefa",
    position: "Resident",
    avatar: dangila2,
    text:
      "The new online services make everything accessible. Highly recommended for all citizens.",
    rating: 4,
  },
  {
    name: "Hanna Solomon",
    position: "Community Leader",
    company: "Dangila Community Forum",
    avatar: dangila3,
    text:
      "Their commitment to local development is inspiring. Transparent and reliable!",
    rating: 5,
  },
  {
    name: "Mulugeta Worku",
    position: "IT Manager",
    company: "Dangila City Hall",
    avatar: dangila4,
    text:
      "Modern digital solutions have made our processes smooth and efficient.",
    rating: 4,
  },
];

// Star rating component (for both display & form input)
function Stars({ count, onChange, editable = false }) {
  return (
    <div className="flex gap-1 text-yellow-400 mt-2 mb-2">
      {[...Array(5)].map((_, i) =>
        editable ? (
          <span
            key={i}
            className="cursor-pointer"
            onClick={() => onChange(i + 1)}
            aria-label={`Give ${i + 1} stars`}
          >
            {i < count ? <FaStar /> : <FaRegStar />}
          </span>
        ) : (
          i < count ? <FaStar key={i} /> : <FaRegStar key={i} />
        )
      )}
    </div>
  );
}

// Optional Carousel
function Carousel({ children, show = 2 }) {
  const [index, setIndex] = useState(0);
  const total = children.length;
  const maxIndex = Math.max(total - show, 0);

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <div className="relative w-full">
      <div className="flex transition-all duration-500"
        style={{
          transform: `translateX(-${(index * 100) / show}%)`,
        }}>
        {children.map((child, i) => (
          <div
            key={i}
            className={`w-full md:w-1/${show} px-2`}
            style={{ flex: `0 0 ${100 / show}%` }}
          >
            {child}
          </div>
        ))}
      </div>
      {/* Controls */}
      {total > show && (
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 pointer-events-none">
          <button
            onClick={prev}
            disabled={index === 0}
            className="pointer-events-auto bg-blue-100 text-blue-700 p-2 rounded-full shadow hover:bg-blue-200 transition"
            aria-label="Previous"
          >
            <MdArrowBack size={22} />
          </button>
          <button
            onClick={next}
            disabled={index === maxIndex}
            className="pointer-events-auto bg-blue-100 text-blue-700 p-2 rounded-full shadow hover:bg-blue-200 transition"
            aria-label="Next"
          >
            <MdArrowForward size={22} />
          </button>
        </div>
      )}
    </div>
  );
}

// Main Testimonials component
export default function Testimonials() {
  // Local testimonials state to add new reviews
  const [testimonials, setTestimonials] = useState(initialTestimonials);

  // Form & submission state
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    text: "",
    rating: 0,
  });
  const [submitted, setSubmitted] = useState(false);

  // Responsive carousel count
  const showCount = window.innerWidth < 768 ? 1 : 2;

  // Animations for form/thank you state
  const formAnim = formOpen ? "animate-slidein" : "animate-slideout";
  const thankAnim = submitted ? "animate-fadein" : "";

  // Handle form value changes
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleStarChange(rating) {
    setForm({ ...form, rating });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Add new testimonial (no avatar/company for user reviews)
    setTestimonials([
      ...testimonials,
      {
        name: form.name,
        position: "Visitor",
        avatar: dangila4, // Customize: Use a default avatar or generate one
        text: form.text,
        rating: form.rating,
      },
    ]);
    setSubmitted(true);
    setTimeout(() => {
      setFormOpen(false);
      setForm({ name: "", text: "", rating: 0 });
      setSubmitted(false);
    }, 2500); // Auto-close thank you after 2.5s
  }

  return (
    <section className="bg-blue-50 px-4 py-20 min-h-screen flex flex-col items-center">
      {/* Headline & Intro */}
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-blue-800 mb-3">Client Feedback</h2>
        <p className="text-lg text-blue-600">
          We value every voice. Here’s what our clients and community have to say about Dangila Administration.
        </p>
      </div>

      {/* Testimonials carousel */}
      <div className="w-full max-w-5xl mx-auto mb-8">
        <Carousel show={showCount}>
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-2xl shadow-lg flex flex-col items-center text-center
                transition-all duration-300 transform hover:scale-105 hover:shadow-2xl
                animate-fadein"
              style={{ animationDelay: `${0.1 + idx * 0.12}s` }}
            >
              <FaQuoteLeft className="text-blue-300 text-3xl mb-2" />
              <img
                src={t.avatar}
                alt={t.name}
                className="w-16 h-16 rounded-full shadow mb-2 object-cover"
              />
              <Stars count={t.rating} />
              <p className="text-blue-900 italic mb-3">{t.text}</p>
              <div className="text-blue-700 font-bold">{t.name}</div>
              <div className="text-blue-600 text-sm mb-2">
                {t.position}{t.company ? `, ${t.company}` : ""}
              </div>
              <FaQuoteRight className="text-blue-300 text-2xl mt-2" />
            </div>
          ))}
        </Carousel>
      </div>

      {/* Add Review Button */}
      <div className="flex flex-col items-center mt-8">
        {!formOpen && !submitted && (
          <button
            onClick={() => setFormOpen(true)}
            className="px-8 py-4 rounded-xl bg-blue-700 text-white font-bold text-lg shadow-lg hover:bg-blue-800 hover:scale-105 transition text-center"
          >
            Add Review
          </button>
        )}
        {/* Review Form with animation */}
        {formOpen && !submitted && (
          <form
            onSubmit={handleSubmit}
            className={`bg-white p-6 rounded-xl shadow-lg mt-6 w-full max-w-md animate-slidein`}
            style={{ animationDuration: "0.5s" }}
          >
            <h3 className="text-xl font-bold text-blue-800 mb-4">Leave a Review</h3>
            <label className="block mb-2 text-blue-700 font-semibold">
              Your Name
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="w-full p-2 mt-1 border rounded focus:outline-none focus:ring focus:ring-blue-200"
              />
            </label>
            <label className="block mb-2 text-blue-700 font-semibold">
              Your Review
              <textarea
                name="text"
                required
                value={form.text}
                onChange={handleChange}
                placeholder="Write your review..."
                rows={3}
                className="w-full p-2 mt-1 border rounded focus:outline-none focus:ring focus:ring-blue-200"
              />
            </label>
            <label className="block mb-2 text-blue-700 font-semibold">
              Star Rating
              <Stars count={form.rating} onChange={handleStarChange} editable />
            </label>
            <div className="flex gap-4 mt-4">
              <button
                type="submit"
                className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800 transition font-bold"
                disabled={!form.name || !form.text || !form.rating}
              >
                Submit
              </button>
              <button
                type="button"
                className="bg-gray-200 text-blue-800 px-6 py-2 rounded hover:bg-gray-300 transition font-bold"
                onClick={() => setFormOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        {/* Thank You Message with animation */}
        {submitted && (
          <div className="bg-green-50 text-green-700 font-bold px-8 py-4 rounded-xl shadow-lg mt-6 animate-fadein"
            style={{ animationDuration: "0.7s" }}>
            Thanks for your review!
          </div>
        )}
        <span className="text-blue-600 mt-2">We’d love to hear from you!</span>
      </div>

      {/* Animations */}
      <style>{`
        .animate-fadein {
          opacity: 0;
          animation: fadein 0.8s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes fadein {
          to { opacity: 1; transform: translateY(0); }
          from { opacity: 0; transform: translateY(20px);}
        }
        .animate-slidein {
          opacity: 0;
          transform: translateY(40px) scale(0.98);
          animation: slidein 0.5s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes slidein {
          to { opacity: 1; transform: translateY(0) scale(1); }
          from { opacity: 0; transform: translateY(40px) scale(0.98);}
        }
        .animate-slideout {
          opacity: 1;
          animation: slideout 0.5s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes slideout {
          to { opacity: 0; transform: translateY(40px) scale(0.98);}
          from { opacity: 1; transform: translateY(0) scale(1);}
        }
      `}</style>
    </section>
  );
}