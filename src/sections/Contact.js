import React, { useState } from "react";
import { FaLinkedin, FaGithub, FaTwitter, FaCheckCircle } from "react-icons/fa";

const initialState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateEmail(email) {
  return /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/.test(email);
}

export default function Contact() {
  const [fields, setFields] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Real-time validation
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));

    setErrors((prev) => {
      let newErr = { ...prev };
      if (value.trim() === "") {
        newErr[name] = "Required";
      } else if (name === "email" && !validateEmail(value)) {
        newErr.email = "Invalid email";
      } else {
        delete newErr[name];
      }
      return newErr;
    });
  };

  // Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.entries(fields).forEach(([key, value]) => {
      if (value.trim() === "") newErrors[key] = "Required";
      if (key === "email" && !validateEmail(value)) newErrors.email = "Invalid email";
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setFields(initialState);
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  // Socials
  const socials = [
    { href: "https://linkedin.com/", icon: FaLinkedin, label: "LinkedIn" },
    { href: "https://github.com/", icon: FaGithub, label: "GitHub" },
    { href: "https://twitter.com/", icon: FaTwitter, label: "Twitter" },
  ];

  return (
    <section className="px-4 py-20 bg-white min-h-screen flex items-center justify-center">
      <div className="w-full max-w-5xl mx-auto bg-blue-50 rounded-3xl shadow-2xl p-8 flex flex-col md:flex-row gap-12">
        {/* Form */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-blue-700 mb-6">Contact Us</h2>
          <form className="space-y-6" autoComplete="off" onSubmit={handleSubmit}>
            {["name", "email", "subject", "message"].map((field) => (
              <div key={field} className="relative">
                <input
                  name={field}
                  type={field === "email" ? "email" : field === "message" ? "text" : "text"}
                  value={fields[field]}
                  onChange={handleChange}
                  required
                  className={
                    `peer w-full px-4 pt-6 pb-2 text-blue-900 placeholder-transparent border-2 rounded-xl shadow transition-all outline-none
                    ${errors[field] ? "border-red-400" : "border-blue-200"}
                    focus:border-blue-500 focus:shadow-blue-200 focus:shadow-lg`
                  }
                  style={{ minHeight: field === "message" ? 80 : undefined }}
                />
                <label
                  htmlFor={field}
                  className={`absolute left-4 top-4 px-1 text-blue-500 bg-blue-50 pointer-events-none transition-all duration-150
                    peer-placeholder-shown:top-5 peer-placeholder-shown:text-base peer-placeholder-shown:text-blue-400
                    peer-focus:-top-2 peer-focus:text-sm peer-focus:text-blue-600
                    ${fields[field] ? "-top-2 text-sm text-blue-600" : ""}`}
                >
                  {field.charAt(0).toUpperCase() + field.slice(1)}
                </label>
                {errors[field] && (
                  <span className="text-xs text-red-500 absolute right-2 top-2">{errors[field]}</span>
                )}
              </div>
            ))}
            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold tracking-wide py-3 rounded-xl shadow-lg mt-2
              transform transition-all duration-150 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
            >
              Send Message
            </button>
            {submitted && (
              <div className="flex items-center justify-center gap-2 mt-6 animate-fadein">
                <FaCheckCircle className="text-green-500 text-2xl animate-bounce" />
                <span className="text-blue-700 font-semibold text-lg">Thank you! We'll be in touch.</span>
              </div>
            )}
          </form>
        </div>
        {/* Info & Map */}
        <div className="flex-1 flex flex-col items-center gap-8">
          <div className="w-full">
            <h3 className="text-xl text-blue-700 font-semibold mb-3">Contact Info</h3>
            <div className="space-y-2 text-blue-900 text-base">
              <div>
                <span className="font-semibold">Email:</span> contact@dangila.gov.et
              </div>
              <div>
                <span className="font-semibold">Phone:</span> +251-XX-XXXXXXX
              </div>
              <div>
                <span className="font-semibold">Address:</span> Dangila City Hall, Dangila, Ethiopia
              </div>
            </div>
            <div className="mt-6 flex gap-6">
              {socials.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-blue-700 text-2xl hover:text-blue-900 hover:scale-125 transition-all duration-150"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
          {/* Map */}
          <div className="w-full">
            <h3 className="text-xl text-blue-700 font-semibold mb-3">Find Us</h3>
            <div className="rounded-xl overflow-hidden shadow-lg border border-blue-200">
              <iframe
                title="Dangila Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=36.8333%2C11.2667%2C36.8363%2C11.2687&amp;layer=mapnik"
                className="w-full h-48 md:h-56"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
      {/* Animations */}
      <style>{`
        .animate-fadein {
          animation: fadein 1s cubic-bezier(.4,0,.2,1) forwards;
        }
        @keyframes fadein {
          from { opacity: 0; transform: translateY(24px);}
          to { opacity: 1; transform: translateY(0);}
        }
      `}</style>
    </section>
  );
}