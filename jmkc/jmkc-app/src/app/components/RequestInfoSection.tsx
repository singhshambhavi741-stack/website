"use client";

import React, { useState, FormEvent } from "react";

export default function RequestInfoSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Email submitted: ${email}`);
  };

  return (
    <section
      className="relative py-[100px] px-5 text-center text-black"
      style={{
        backgroundImage: "url('/pexels-fauxels-3184292.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-white/50" />
      <div className="relative z-10">
        <h2 className="text-4xl font-bold uppercase tracking-widest mb-3">
          Request More Information
        </h2>
        <p className="text-lg mb-10 font-normal max-w-xl mx-auto">
          Fill out the form below and our team will contact you shortly.
        </p>
        <form
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto flex flex-col gap-6 items-stretch"
        >
          <label htmlFor="email" className="text-left font-semibold text-lg">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-5 py-3 rounded-lg bg-white/90 text-black placeholder-black text-base outline-none border border-gray-300 focus:border-black"
          />
          <button
            type="submit"
            className="self-center w-40 py-3 rounded-full bg-white text-black font-bold text-lg shadow-md hover:bg-gray-800 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
