import React, { useState } from "react";

// Modal for placeholder info
function InfoModal({ open, onClose, message }) {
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
 * Home Page
 * Modern, proportional, visually balanced buttons with smooth hover, rounded corners, and shadow.
 */
export default function Home() {
  const [showModal, setShowModal] = useState(false);
  const infoText = "Currently, Dangila Town has no official website.";

  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center px-4"
      style={{
        background: "linear-gradient(135deg, #c3ecfd 0%, #e0c3fc 100%)",
        fontFamily: "'Inter', 'Montserrat', Arial, sans-serif"
      }}
    >
      <h1
        className="w-full text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-purple-600 to-pink-500 pt-16 pb-4 text-center animate-slidein"
        style={{ letterSpacing: "1px" }}
      >
        Welcome to Dangila Administration
      </h1>
      <p className="w-full max-w-2xl text-base md:text-lg text-gray-700 mb-10 font-medium text-center animate-fadein" style={{ animationDelay: "0.15s" }}>
        Explore vibrant community, local services, and new opportunities in Dangila Town.
      </p>
      {/* Modern, proportional buttons */}
      <div className="w-full max-w-md flex flex-col sm:flex-row gap-6 justify-center items-center px-2 animate-fadein" style={{ animationDelay: "0.25s" }}>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="
            flex-1 min-w-[120px] max-w-xs
            px-6 py-3
            rounded-full
            bg-gradient-to-r from-blue-500 to-purple-500
            text-white text-base md:text-lg font-semibold
            shadow-lg
            hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600
            hover:scale-105 hover:shadow-xl
            transition-all duration-300
            focus:outline-none focus:ring-2 focus:ring-blue-300
            text-center
          "
          aria-label="Visit Dangila Town"
        >
          Visit Dangila
        </button>
        <a
          href="https://www.google.com/maps/place/Dangila"
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex-1 min-w-[120px] max-w-xs
            px-6 py-3
            rounded-full
            bg-gradient-to-r from-green-400 to-blue-400
            text-white text-base md:text-lg font-semibold
            shadow-lg
            hover:bg-gradient-to-r hover:from-green-500 hover:to-blue-500
            hover:scale-105 hover:shadow-xl
            transition-all duration-300
            focus:outline-none focus:ring-2 focus:ring-green-300
            text-center
          "
          aria-label="Get Map of Dangila Town"
        >
          Get Map
        </a>
      </div>
      <InfoModal
        open={showModal}
        onClose={() => setShowModal(false)}
        message={infoText}
      />
      {/* Animations */}
      <style>{`
        .animate-fadein {
          opacity: 0;
          animation: fadein 0.8s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes fadein {
          to { opacity: 1; transform: translateY(0);}
          from { opacity: 0; transform: translateY(18px);}
        }
        .animate-slidein {
          opacity: 0;
          animation: slidein 0.9s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes slidein {
          to { opacity: 1; transform: translateY(0);}
          from { opacity: 0; transform: translateY(-32px);}
        }
      `}</style>
    </section>
  );
}

/*
Customizations:
- Change infoText for modal message.
- Adjust button colors, gradients, and sizing via Tailwind classes.
- Hover, focus, and shadow effects are built in.
- Responsive: buttons stack on mobile, inline on desktop/tablet.
*/