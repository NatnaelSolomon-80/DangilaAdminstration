import React from "react";

function Footer() {
  return (
    <footer className="bg-blue-100 text-blue-700 py-6 text-center shadow-inner mt-8 rounded-t-2xl">
      <span className="font-semibold">© {new Date().getFullYear()} Dangila Administration. All rights reserved.</span>
    </footer>
  );
}

export default Footer;