import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-inner">
        <span>© {new Date().getFullYear()} Karka_app for language lovers</span>
      </div>
    </footer>
  );
}
