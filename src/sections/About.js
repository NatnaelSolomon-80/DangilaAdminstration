import React, { useState} from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Replace these with your own images in /public
const images = [
  {
    src: "/4.jpeg",
    alt: "Dangila Town Center",
    desc: "The vibrant heart of Dangila.",
  },
  {
    src: "/dangila2.jpg",
    alt: "Dangila Nature",
    desc: "Lush landscapes around Dangila.",
  },
  {
    src: "/dangila1.jpg",
    alt: "Dangila Landmark",
    desc: "Historic local landmarks.",
  },
  {
    src: "/dangila3.jpg",
    alt: "Dangila Community",
    desc: "Welcoming people of Dangila.",
  },
];

export default function AboutDangila() {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  // Handle left/right navigation
  const prev = () => setCurrent((c) => Math.max(c - 1, 0));
  const next = () => setCurrent((c) => Math.min(c + 1, total - 1));

  return (
    <section className="px-4 py-16 bg-white min-h-screen flex flex-col items-center">
      {/* Headline & Intro */}
      <div className="max-w-2xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-extrabold text-blue-800 mb-3">Welcome to Dangila</h2>
        <p className="text-lg text-blue-600">
          Dangila is a historic town in northwestern Ethiopia, renowned for its lively markets, rich culture, and beautiful landscapes.
        </p>
      </div>

      {/* Carousel Section */}
      <div className="relative w-full max-w-2xl mx-auto mb-10">
        {/* Arrow Buttons */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-blue-100 transition"
          aria-label="Previous"
        >
          <FaChevronLeft size={24} />
        </button>
        <button
          onClick={next}
          disabled={current === total - 1}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white p-2 rounded-full shadow hover:bg-blue-100 transition"
          aria-label="Next"
        >
          <FaChevronRight size={24} />
        </button>

        {/* Images Flow Side to Side */}
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <div
            className="flex transition-transform duration-700"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {images.map((img, idx) => (
              <div
                key={img.src}
                className={`min-w-full flex-shrink-0 flex flex-col items-center justify-center
                  transition-all duration-500 ${idx === current ? 'opacity-100 scale-100' : 'opacity-60 scale-95'}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-64 object-cover rounded-2xl transition-transform duration-700 hover:scale-105 hover:shadow-xl"
                  draggable={false}
                />
                <div className="p-3 text-blue-800 text-center text-base">{img.desc}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Dots indicator */}
        <div className="flex justify-center mt-3 gap-2">
          {images.map((_, idx) => (
            <span
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full cursor-pointer transition
                ${current === idx ? "bg-blue-700" : "bg-blue-200"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}