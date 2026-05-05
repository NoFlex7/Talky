"use client";

import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setLoading(false);
    setSuccess(true);
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto flex justify-between items-center p-6">

          <h1 className="text-xl font-semibold text-[#1f5c49]">
            Talky English Center
          </h1>

          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-[#1f5c49]"
          >
            Back to Home
          </Link>

        </div>
      </header>

      {/* CONTACT CARD */}
      <section className="flex items-center justify-center py-20 px-4">

        <div className="bg-white border rounded-2xl shadow-sm p-8 w-full max-w-xl">

          <h2 className="text-3xl font-semibold text-[#1f5c49] text-center">
            Contact Us
          </h2>

          <p className="text-center text-gray-500 mt-2 text-sm">
            We will contact you soon
          </p>

          {/* SUCCESS MESSAGE */}
          {success && (
            <p className="text-green-600 text-sm text-center mt-4">
              Message sent successfully!
            </p>
          )}

          {/* FORM */}
          <form onSubmit={sendMessage} className="mt-6 space-y-4">

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full border p-3 rounded-md text-black"
              required
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full border p-3 rounded-md text-black"
              required
            />

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Your Message"
              className="w-full border p-3 rounded-md h-28 text-black"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1f5c49] text-white py-3 rounded-md "
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}