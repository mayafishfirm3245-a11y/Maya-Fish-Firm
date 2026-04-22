"use client";

import { MapPin, Mail, Phone, Printer } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        toast.success("Message sent successfully!", {
          style: {
            background: "#0A2A4A",
            color: "#fff",
          },
        });

        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        toast.error("Failed to send message", {
          style: {
            background: "#ff4d4f",
            color: "#fff",
          },
        });
      }
    } catch (err) {
      toast.error("Something went wrong!", {
        style: {
          background: "#ff4d4f",
          color: "#fff",
        },
      });
    }

    setLoading(false);
  };

  return (
    <section className="bg-white font-serif py-10 px-4">
      <div className="max-w-6xl mx-auto relative">
        {/* MAIN FORM CARD */}
        <div className="bg-[#fefeff] border border-[#231a99] shadow-[0_20px_60px_rgba(0,0,0,0.2)] overflow-hidden p-6 :p-10 flex flex-col md:flex-row items-center gap-10 xl:mb-0 lg:mb-0 mb-5">
          {/* LEFT SPACE (FOR FLOAT CARD) */}
          <div className="hidden md:block w-0 lg:w-[20vw] md:w-[2vw]" />

          {/* FORM */}
          <div className="flex-1 w-full max-w-md">
            <h2 className="text-3xl md:text-5xl font-semibold text-black leading-tight">
              Get in Touch
            </h2>

            <p className="text-[#4D4D4D] text-sm md:text-base font-medium mb-6 mt-2">
              Feel free to drop us a line below!
            </p>

            <form onSubmit={handleSubmit} className="space-y-2">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-[#eaeaea] px-4 py-3 outline-none"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                type="email"
                placeholder="Your Email"
                className="w-full bg-[#eaeaea] px-4 py-3 outline-none"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Your Phone"
                className="w-full bg-[#eaeaea] px-4 py-3 outline-none"
              />

              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                placeholder="Typing your message here....."
                className="w-full bg-[#eaeaea] px-4 py-3 outline-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-br from-[#0A2A4A] to-[#2C7CB0] text-white px-8 py-2 shadow-md hover:scale-105 transition"
              >
                {loading ? "Sending..." : "SEND"}
              </button>
            </form>
          </div>

          {/* RIGHT IMAGE (THIS IS YOUR RED BOX AREA) */}
          <div className="hidden translate-x-10 h-full md:flex w-[300px] lg:w-[360px] right-0 justify-center">
            <img
              src="/contactbg1.png"
              alt="Contact"
              className="w-full h-full object-cover opacity-25"
            />
          </div>
        </div>

        {/* FLOATING LEFT CARD */}
        <div className="bg-gradient-to-br from-[#0A2A4A] to-[rgb(44,124,176)] border-[1.5px] border-[#1B3A6B] text-white p-6 sm:p-8 xl:p-14 h-[65%] w-full sm:w-[100%] xl:w-[380px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] xl:absolute xl:-left-16 xl:top-1/2 xl:-translate-y-1/2 relative mb-8 xl:mb-0 xl:mt-0 md:mt-6 mt-4">
          <h3 className="font-semibold text-xl md:text-2xl mb-6">Contact Us</h3>

          <div className="space-y-8 text-sm md:text-base">
            {/* ADDRESS */}
            <div className="flex items-start gap-4">
              <div className="p-2">
                <MapPin size={18} />
              </div>
              <p className="leading-relaxed text-sm text-white">
                NO 20, RAJAJI STREET, LAKSHMIPURAM, CHENNAI, <br /> Pin 600099
              </p>
            </div>

            {/* EMAIL */}
            <div className="flex items-center gap-4">
              <div className="p-2 ">
                <Mail size={18} />
              </div>
              <p className="text-white break-all">mayafishfirm3245@gmail.com</p>
            </div>

            {/* PHONE */}
            <div className="flex items-center gap-4">
              <div className="p-2 ">
                <Phone size={18} />
              </div>
              <p className="text-white">+91 8056142174</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
