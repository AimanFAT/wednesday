// MjPage.tsx
// Pure React + Tailwind CSS homepage component — no extra libraries required.
// Drop this file into a React project with Tailwind configured.

import React from "react";

export default function MjPage() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* NAVBAR */}
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold">MJ</div>
            <span className="font-semibold text-lg">MJ Studio</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Build your next project with MJ</h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">A simple and elegant homepage layout built with Tailwind CSS. No extra setup, no libraries — just clean code.</p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#" className="px-6 py-3 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">Get Started</a>
          <a href="#features" className="px-6 py-3 border rounded-lg hover:bg-gray-100">Learn More</a>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center">Features</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="p-6 border rounded-xl text-center shadow-sm">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-gray-600 mt-2 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Simple Pricing</h2>
        <p className="mt-2 text-gray-600">Start free and upgrade when you need more.</p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {pricing.map((p, i) => (
            <div key={i} className="p-6 bg-white border rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg">{p.plan}</h3>
              <p className="mt-2 text-3xl font-bold">{p.price}</p>
              <ul className="mt-4 text-sm text-gray-600 space-y-1">
                {p.features.map((f, i2) => <li key={i2}>• {f}</li>)}
              </ul>
              <button className="mt-6 w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Choose</button>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-gray-100 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} MJ Studio — All rights reserved.
      </footer>
    </div>
  );
}

const features = [
  { title: "Fast Setup", desc: "Just copy and paste this file.", icon: "⚡" },
  { title: "Responsive", desc: "Looks great on mobile and desktop.", icon: "📱" },
  { title: "Clean Code", desc: "Easy to read and customize.", icon: "✨" },
];

const pricing = [
  { plan: "Free", price: "$0", features: ["Basic Components", "Email Support"] },
  { plan: "Pro", price: "$19/mo", features: ["All Features", "Priority Support"] },
  { plan: "Enterprise", price: "Custom", features: ["Unlimited Users", "Dedicated Support"] },
];
