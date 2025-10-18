// components/Footer.tsx
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-10 px-6 text-center mt-16 border-t border-gray-800">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-amber-400 mb-3">
          Coffeesta ☕
        </h2>
        <p className="text-sm mb-6">
          Brewing moments of joy — one cup at a time.
        </p>

        {/* Social Icons */}
        <div className="flex justify-center space-x-6 mb-6">
          <a
            href="#"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            <FaFacebookF size={18} />
          </a>
          <a
            href="#"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            <FaInstagram size={18} />
          </a>
          <a
            href="#"
            className="hover:text-amber-400 transition-colors duration-300"
          >
            <FaTwitter size={18} />
          </a>
        </div>

        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} <span className="text-amber-400">Coffeesta</span> — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
