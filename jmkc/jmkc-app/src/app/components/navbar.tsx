"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiSearch, FiX, FiShoppingCart } from "react-icons/fi";
import { useCart } from   "../context/CradContext" // ✅ FIXED PATH

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [openSearch, setOpenSearch] = useState(false);
  const { cart } = useCart();

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleTheme = () => {
    const mode = !darkMode;
    setDarkMode(mode);
    document.documentElement.classList.toggle("dark", mode);
    localStorage.setItem("theme", mode ? "dark" : "light");
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-5">
        <div className="mx-auto w-fit flex items-center gap-6 bg-[#001129]/85 backdrop-blur-md px-6 py-2 rounded-full shadow-lg">

          <Image
            src="/360_F_358573538_BNoT22Ti0oklTZRqBkvSevVaAHLBam5b.jpg"
            width={45}
            height={45}
            alt="Logo"
          />

          <ul className="flex gap-6 text-white">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>

          {/* CART ICON */}
          <button className="relative p-2 bg-white rounded">
            <FiShoppingCart size={18} />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </button>

          {/* SEARCH */}
          <button
            onClick={() => setOpenSearch(true)}
            className="p-2 bg-white"
          >
            <FiSearch />
          </button>

          {/* THEME */}
          <button onClick={toggleTheme} className="p-2 ">
            {darkMode ? "🌙" : "☀️"}
          </button>
        </div>
      </nav>

      {/* SEARCH MODAL */}
      {openSearch && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex justify-center pt-32">
          <div className="bg-white p-4 rounded-xl w-[90%] max-w-xl">
            <div className="flex justify-between mb-3">
              <h2>Search</h2>
              <button onClick={() => setOpenSearch(false)}>
                <FiX />
              </button>
            </div>
            <input
              className="w-full border px-4 py-3 rounded"
              placeholder="Search..."
              autoFocus
            />
          </div>
        </div>
      )}
    </>
  );
}
