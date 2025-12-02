import React from "react";
import { motion } from "framer-motion";
import janaki from "./assets/Janaki-temple-nepal.jpg";
import janaki1 from "./assets/JanakpurSham.jpg";
import janaki2 from "./assets/the-beautiful-janaki.jpg";
import janaki3 from "./assets/Janki_Mandir_alt_version.jpg";
import janaki4 from "./assets/1024px-photo.jpg";
import janaki5 from "./assets/janki -asthan1.jpg";
import janaki6 from "./assets/mainSitaDham2.jpg";
import janaki7 from "./assets/sitaDham1.jpg";

export default function App() {
  const packages = [
    {
      id: 1,
      title: "Janakpur Divine Darshan – 2 Days",
      price: "₹3,499",
      days: "2 Days / 1 Night",
      short: "Janaki Mandir Darshan + Mithila Culture Walk",
      img: janaki,
    },
    {
      id: 2,
      title: "Maa Sita Temple Yatra – 1 Day",
      price: "₹1,199",
      days: "1 Day",
      short: "Guided Darshan, Prasad, Aarti Experience",
      img: janaki4,

    },
    {
      id: 3,
      title: "Mithila Spiritual Tour – 4 Days",
      price: "₹9,499",
      days: "4 Days / 3 Nights",
      short: "Janakpur + Sita Temples + Sacred Spots",
      img: janaki2
    },
    {
      id: 4,
      title: "Janki Asthan  – 4 Days",
      price: "₹9,499",
      days: "4 Days / 3 Nights",
      short: "Janakpur + Sita Temples + Sacred Spots",
      img: janaki5
    },
    {
      id: 5,
      title: "Punaura Dham Spiritual Tour – 4 Days",
      price: "₹9,499",
      days: "4 Days / 3 Nights",
      short: "Janakpur + Sita Temples + Sacred Spots",
      img: janaki6
    },
    {
      id: 6,
      title: "Maa janki Janm Astali Spiritual Tour – 4 Days",
      price: "₹9,499",
      days: "4 Days / 3 Nights",
      short: "Janakpur + Sita Temples + Sacred Spots",
      img: janaki7
    },
   
  ];
  return (
    <div className="min-h-screen bg-[#faf6f2] text-gray-800 font-[Poppins]">

      {/* NAVBAR */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-rose-700">
            MaaSitaTours
          </motion.div>

          <nav className="hidden md:flex space-x-6 text-sm font-medium">
            <a href="#packages" className="hover:text-rose-600">Packages</a>
            <a href="#about" className="hover:text-rose-600">About</a>
            <a href="#contact" className="hover:text-rose-600">Contact</a>
          </nav>

          {/* Language Switcher */}
          <div className="flex items-center gap-3">
            <select className="border border-rose-300 p-1 rounded text-sm bg-white">
              <option value="en">English</option>
            </select>

            <a href="/login" className="px-4 py-2 border border-rose-600 text-rose-600 rounded-lg text-sm">
              Login
            </a>
            <a href="/SignUp" className="px-4 py-2 border border-rose-600 text-rose-600 rounded-lg text-sm">
              SignUp
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative">
        <div
          className="h-[70vh] bg-cover bg-center"
          style={{
            backgroundImage:
                `url(${janaki3})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/30"></div>

          <div className="absolute inset-0 max-w-6xl mx-auto px-4 flex items-center">
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="text-white max-w-xl">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                Discover the Spiritual Heart of Mithila
              </h1>
              {/*<p className="mt-4 text-lg text-white/90">Affordable pilgrimage experiences to Maa Sita Temple & Janakpur Mandir.</p>*/}

              {/*<div className="mt-6 flex gap-4">
                <a href="#packages" className="px-6 py-3 bg-rose-600 text-white rounded-lg text-lg font-semibold">View Packages</a>
                <a href="#contact" className="px-6 py-3 border border-white/50 rounded-lg text-white text-lg font-semibold">Contact Us</a>
              </div>*/}
            </motion.div>
          </div>

        </div>
      </section>

      {/* EXTRA INFO */}
      <section className="max-w-7xl mx-auto px-4 py-10 mt-10 bg-white rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-rose-700 text-center">Why Choose MaaSitaTours?</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 text-center">
          <div className="p-6 bg-[#fdf8f6] rounded-xl shadow">
            <h2 className="text-xl font-semibold text-rose-700">Verified Guides</h2>
            <p className="mt-2 text-gray-600 text-sm">Local experts with deep knowledge of Janakpur & Mithila culture.</p>
          </div>

          <div className="p-6 bg-[#fdf8f6] rounded-xl shadow">
            <h2 className="text-xl font-semibold text-rose-700">Affordable Packages</h2>
            <p className="mt-2 text-gray-600 text-sm">Best prices for spiritual tours with transparent billing.</p>
          </div>

          <div className="p-6 bg-[#fdf8f6] rounded-xl shadow">
            <h2 className="text-xl font-semibold text-rose-700">Comfortable Travel</h2>
            <p className="mt-2 text-gray-600 text-sm">Air-conditioned vehicles, quality hotels & peaceful journey.</p>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="max-w-7xl mx-auto px-4 py-10 mt-10 bg-white rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold text-center text-rose-700">Popular Pilgrimage Packages</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {packages.map((p) => (
            <motion.div whileHover={{ scale: 1.03 }} key={p.id} className="bg-[#fdfaf7] rounded-xl shadow-lg overflow-hidden">

              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url('${p.img}')` }}></div>

              <div className="p-5">
                <h3 className="font-semibold text-xl">{p.title}</h3>
                <p className="text-rose-600 font-bold text-lg mt-1">{p.price}</p>
                <p className="text-sm text-gray-600 mt-2">{p.short}</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500">{p.days}</span>
                  <a href="#book" className="px-3 py-1 bg-rose-600 text-white rounded-md text-sm">Book</a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold text-rose-700">About MaaSitaTours</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">We provide spiritual tours across Mithila, focusing on Maa Sita Temple, Janakpur Mandir, and sacred heritage sites. Our goal is to offer peaceful, safe, and affordable pilgrimage experiences.</p>

          <ul className="mt-5 space-y-2 text-gray-600 text-sm">
            <li>• Verified guides with cultural knowledge</li>
            <li>• Comfortable travel and accommodation</li>
            <li>• Transparent pricing with no hidden charges</li>
          </ul>
        </div>

        <img 
        src={janaki3} 
        className="rounded-xl shadow-lg" 
        alt="janaki3" 
          />
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-7xl mx-auto px-4 mt-12 bg-white p-8 rounded-2xl shadow-xl">
        <h3 className="text-2xl font-semibold text-rose-700">Book a Package / Contact Us</h3>
        <p className="text-gray-600 mt-2">Fill out the form for exiting offer— we will call you immediately.</p>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <input className="p-3 border rounded-lg" placeholder="Full Name" />
          <input className="p-3 border rounded-lg" placeholder="Phone Number" />
          <input className="p-3 border rounded-lg" placeholder="Email" />

          <select className="p-3 border rounded-lg">
            <option>Select Package</option>
            {packages.map((p) => (
              <option key={p.id}>{p.title}</option>
            ))}
          </select>

          <textarea className="md:col-span-2 p-3 border rounded-lg" placeholder="Message"></textarea>

          <button className="md:col-span-2 px-6 py-3 bg-rose-600 text-white rounded-lg shadow">
            Submit
          </button>
        </form>
      </section>

      <footer className="text-center text-sm text-gray-600 py-6 mt-12">
       ALL RIGHT RESERVED © MaaSitaTours
      </footer>
    </div>
  );
}
