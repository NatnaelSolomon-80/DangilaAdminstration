import React, { useState } from "react";

// Modal for unavailable service info
function ServiceModal({ open, onClose, message }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-2xl p-6 max-w-xs w-full shadow-xl relative animate-fadein">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 px-2 py-1 text-gray-600 hover:bg-gray-200 rounded-full focus:outline-none"
          aria-label="Close message"
        >
          &times;
        </button>
        <div className="text-center text-gray-800 text-lg font-medium">
          {message}
        </div>
      </div>
    </div>
  );
}

/**
 * Services Page
 * - Modern, responsive service cards with smooth gradient backgrounds, rounded corners, and shadow.
 * - "Learn More" button shows a modal with placeholder message if no link exists.
 */
export default function Services() {
  const [openModalIndex, setOpenModalIndex] = useState(null);
  const infoText = "Currently, there is no well-organized official website for this service.";

  // Example services; replace with your actual service data
  const services = [
    { title: "Health", description: "Healthcare support and info." },
    { title: "Education", description: "Schools and learning resources." },
    { title: "Transport", description: "Public transport and logistics." },
    { title: "Agriculture", description: "Agricultural support and resources." },
    { title: "Tourism", description: "Tourist attractions and guidance." },
    { title: "Safety", description: "Community safety and emergency info." },
  ];

  return (
    <section
      className="min-h-screen flex flex-col items-center px-4 py-10 bg-white"
      style={{ fontFamily: "'Inter', 'Montserrat', Arial, sans-serif" }}
    >
      <h2 className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-8 text-center animate-fadein">
        Services
      </h2>
      {/* Responsive, modern service cards */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, idx) => (
          <div
            key={service.title}
            className={`
              group
              bg-gradient-to-br from-blue-50 via-white to-purple-100
              rounded-3xl shadow-lg
              px-8 py-10
              flex flex-col items-center
              transition-all duration-300 ease-in-out
              animate-fadein
              hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-tl hover:from-purple-100 hover:to-blue-50
            `}
            style={{
              animationDelay: `${0.1 + idx * 0.08}s`
            }}
          >
            <div className="text-2xl font-bold text-blue-800 mb-4 text-center">{service.title}</div>
            <div className="text-gray-700 mb-8 text-center text-base md:text-lg">{service.description}</div>
            {/* Learn More Button */}
            <button
              type="button"
              onClick={() => setOpenModalIndex(idx)}
              className="
                w-full px-5 py-3 rounded-full
                bg-gradient-to-r from-blue-500 to-purple-500
                text-white text-base md:text-lg font-semibold
                shadow-md
                hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600
                hover:scale-105 hover:shadow-xl
                transition-all duration-300
                focus:outline-none focus:ring-2 focus:ring-blue-300
              "
              aria-label={`Learn more about ${service.title}`}
            >
              Learn More
            </button>
            {/* Modal for unavailable link */}
            <ServiceModal
              open={openModalIndex === idx}
              onClose={() => setOpenModalIndex(null)}
              message={infoText}
            />
          </div>
        ))}
      </div>
      {/* Animations */}
      <style>{`
        .animate-fadein {
          opacity: 0;
          transform: translateY(24px);
          animation: fadein 0.7s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes fadein {
          to { opacity: 1; transform: translateY(0);}
        }
      `}</style>
    </section>
  );
}

/*
--- Customization Notes ---

- Change the "services" array for your real data; you can add images or icons inside each card as needed.
- To adjust card size: tweak px-8 py-10 for padding, gap-10 for spacing, rounded-3xl for corners.
- To adjust colors: change bg-gradient-to-br/from-blue-50/via-white/to-purple-100 for background.
- To adjust button size: px-5 py-3, text-base/md:text-lg, rounded-full.
- Animations: card entrance is fade-in from below. On hover, cards scale up and shadow increases.
- Responsive: grid shows 1 card per row on mobile, 2 on tablet, 3+ on desktop.
- All styling uses Tailwind CSS for easy tweaks.
*/