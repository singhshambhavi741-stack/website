"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Instagram,
  Facebook,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative w-full bg-gradient-to-br from-[#02122b] via-[#041c3f] to-[#02122b] text-white">
      {/* subtle texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.3)_1px,transparent_1px)] bg-[length:20px_20px]" />

      <div className="relative px-6 sm:px-12 lg:px-24 py-20">
        {/* MAIN GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-14">

          {/* BRAND */}
          <div className="lg:col-span-4 space-y-6">
            <Image
              src="/360_F_358573538_BNoT22Ti0oklTZRqBkvSevVaAHLBam5b.jpg"
              alt="JMKC Logo"
              width={90}
              height={90}
              className="object-contain"
              priority
            />

            <p className="text-sm text-gray-300 leading-relaxed max-w-md">
              DP Fashion brings modern, comfortable, and stylish clothing for
              Women, Men, and Kids. Designed to match your lifestyle.
            </p>

            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin size={18} />
                <span>Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>support@jmkcfashion.com</span>
              </div>
            </div>
          </div>

          {/* SHOP */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold mb-6">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/collections/women" className="hover:text-white">Women</Link></li>
              <li><Link href="/collections/men" className="hover:text-white">Men</Link></li>
              <li><Link href="/collections/kids" className="hover:text-white">Kids</Link></li>
              <li><Link href="/collections" className="hover:text-white">All Collections</Link></li>
            </ul>
          </div>

          {/* CUSTOMER CARE */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-semibold mb-6">Customer Care</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white">Shipping & Delivery</Link></li>
              <li><Link href="#" className="hover:text-white">Returns & Exchange</Link></li>
              <li><Link href="#" className="hover:text-white">FAQs</Link></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="lg:col-span-3">
            <h3 className="text-lg font-semibold mb-6">Stay Updated</h3>

            <div className="relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full bg-transparent border border-gray-400 px-5 py-3 pr-12 text-sm focus:outline-none focus:border-white"
              />
              <button
                aria-label="Subscribe"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-[#02122b] rounded-full p-2 hover:scale-105 transition"
              >
                <Send size={16} />
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-3">
              New arrivals, offers & fashion updates.
            </p>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-600 mt-16 pt-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-400">
          <p>© 2025 JMKC Fashion. All rights reserved.</p>

          <div className="flex gap-4">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <span>|</span>
            <Link href="#" className="hover:text-white">Terms</Link>
          </div>

          {/* SOCIAL */}
          <div className="flex gap-5">
            <Link href="#" className="hover:text-pink-500">
              <Instagram size={22} />
            </Link>
            <Link href="#" className="hover:text-blue-500">
              <Facebook size={22} />
            </Link>
            <Link href="#" className="hover:text-red-500">
              <Youtube size={22} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
