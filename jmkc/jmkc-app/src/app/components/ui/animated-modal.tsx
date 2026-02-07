"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function AnimatedModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* === WHITE BROCHURE BUTTON (SLIDING ICON) === */}
      <button
        onClick={() => setOpen(true)}
        className="relative group px-4 py-2 rounded-[50] bg-white text-black border border-black/20 overflow-hidden flex items-center gap-2 shadow"
      >
        {/* Sliding Icon */}
        <span className="absolute left-[-30px] group-hover:left-2 transition-all duration-300">
          📄
        </span>

        {/* Sliding Text */}
        <span className="transform group-hover:translate-x-5 transition-all duration-300 font-medium border-50%">
          Brochure
        </span>
      </button>

      {/* === MODAL OVERLAY === */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            {/* === MODAL CONTENT === */}
            <motion.div
              className="bg-white dark:bg-neutral-900 rounded-xl shadow-xl p-8 max-w-md w-[90%]"
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-center mb-4">
                Download Brochure
              </h2>

              <p className="text-center text-gray-600 dark:text-gray-300 mb-6">
                Get our latest company brochure in PDF format.
              </p>

              {/* Icons */}
              <div className="flex justify-center gap-3 mb-6">
                {["📄", "📁", "📘"].map((icon, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 3.1, rotate: 8 }}
                    className="text-4xl"
                  >
                    {icon}
                  </motion.div>
                ))}
              </div>

              {/* === BUTTONS === */}
              <div className="flex justify-center gap-4">

                {/* Cancel Button */}
                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 bg-gray-200 dark:bg-neutral-700 text-black dark:text-white rounded-lg"
                >
                  Cancel
                </button>

                {/* BLACK DOWNLOAD BUTTON */}
                <a
                  href="/brochure.pdf"
                  download
                  className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg"
                >
                  Download PDF
                </a>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
