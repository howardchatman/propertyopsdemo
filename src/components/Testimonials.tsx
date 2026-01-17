"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Marcus Williams",
    type: "Property Manager",
    company: "Bayshore Apartments",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote:
      "PropertyOps transformed how we manage our 500+ unit apartment complex. The AI phone agent AIVA handles tenant calls 24/7, and maintenance requests are automatically routed to vendors. We've reduced response time by 80%.",
    metric: "500+ Units Managed",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah Chen",
    type: "Operations Director",
    company: "Midwest Industrial Partners",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    quote:
      "Managing 15 warehouse facilities across 4 states used to be a nightmare. Now everything is in one dashboard - maintenance, compliance, vendor invoices. The time savings alone paid for the platform in 2 months.",
    metric: "15 Warehouses, 4 States",
    rating: 5,
  },
  {
    id: 3,
    name: "James Patterson",
    type: "CEO",
    company: "Urban Office Holdings",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    quote:
      "The accounting integration is phenomenal. Rent collection, expense tracking, and financial reporting - all automated. Our late payment rate dropped from 15% to under 3% in the first quarter.",
    metric: "85% Reduction in Late Payments",
    rating: 5,
  },
  {
    id: 4,
    name: "Lisa Rodriguez",
    type: "Property Owner",
    company: "Rodriguez Commercial Group",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote:
      "As a landlord with mixed-use properties, I needed something that could handle retail, office, and residential tenants. PropertyOps does it all. The tenant portal alone has eliminated 90% of phone calls to my office.",
    metric: "Mixed-Use Portfolio",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-forest-100 text-forest-700 rounded-full text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Trusted by Property Managers Everywhere
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See how PropertyOps is helping property managers save time, reduce costs, and improve tenant satisfaction.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto">
          <div className="p-8 md:p-12">
            <Quote className="w-12 h-12 text-forest-200 mb-6" />

            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
              &ldquo;{current.quote}&rdquo;
            </p>

            {/* Rating */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(current.rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-gold-500 fill-gold-500"
                />
              ))}
            </div>

            {/* Author */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-gray-900">{current.name}</h4>
                  <p className="text-gray-500">
                    {current.type} • {current.company}
                  </p>
                  <span className="inline-block mt-1 px-3 py-1 bg-forest-50 text-forest-600 rounded-full text-xs font-medium">
                    {current.metric}
                  </span>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-forest-100 hover:text-forest-600 flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-forest-100 hover:text-forest-600 flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1 bg-gray-100">
            <div
              className="h-full bg-gradient-to-r from-forest-400 to-forest-600 transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Testimonial Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-forest-500 w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10,000+", label: "Properties Managed" },
            { value: "500+", label: "Companies Trust Us" },
            { value: "99.9%", label: "Uptime Guarantee" },
            { value: "4.9/5", label: "Customer Rating" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-forest-600">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
