import React, { useState } from "react";

const navLinks = [
  { label: "Home", id: "heroRef" },
  { label: "Services", id: "servicesRef" },
  { label: "Testimonials", id: "testimonialsRef" },
  { label: "About", id: "aboutRef" },
  { label: "Contact", id: "contactRef" },
];

function Navbar({ refs }) {
  const [open, setOpen] = useState(false);

  const scrollTo = (refId) => {
    refs[refId]?.current?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 shadow-md flex items-center justify-between px-6 py-3">
      <div className="font-bold text-xl tracking-wide text-blue-700">Dangila Administration</div>
      {/* Hamburger Button (always visible) */}
      <button
        className="flex flex-col gap-1.5 focus:outline-none"
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <span className="block w-7 h-1 rounded bg-blue-600"></span>
        <span className="block w-7 h-1 rounded bg-blue-600"></span>
        <span className="block w-7 h-1 rounded bg-blue-600"></span>
      </button>
      {/* Drawer Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <span className="font-bold text-blue-700">Menu</span>
          <button
            className="text-2xl font-bold text-blue-700"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            &times;
          </button>
        </div>
        <nav className="flex flex-col mt-6 gap-2">
          {navLinks.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-blue-800 font-medium text-lg px-6 py-3 rounded hover:bg-blue-100 transition"
            >
              {label}
            </button>
          ))}
        </nav>
      </div>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/20 z-40"
          onClick={() => setOpen(false)}
        ></div>
      )}
    </header>
  );
}

export default Navbar;