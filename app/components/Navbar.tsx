"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Cart", path: "/cart", icon: <ShoppingCart size={18} /> },
    { name: "Login", path: "/login", icon: <User size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-black/40 backdrop-blur-lg border-b border-gray-800 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-amber-400 tracking-wide hover:text-amber-500 transition-colors duration-300"
        >
          Brew Haven ☕
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-6">
          {links.map(({ name, path, icon }) => (
            <li key={name}>
              <Link
                href={path}
                className={`flex items-center gap-2 px-3 py-1 rounded-md transition-all duration-300 ${
                  pathname === path || pathname.startsWith(path)
                    ? "text-amber-400 bg-amber-400/10"
                    : "text-gray-300 hover:text-amber-300 hover:bg-gray-800/50"
                }`}
              >
                {icon && <span>{icon}</span>}
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
