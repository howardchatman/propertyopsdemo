"use client";

import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Warehouse,
} from "lucide-react";
import Link from "next/link";

const AIVA_PHONE = "(713) 999-2094";

const footerLinks = {
  features: [
    { name: "Property Management", href: "/features/properties" },
    { name: "Maintenance Tracking", href: "/features/maintenance" },
    { name: "Accounting & Invoicing", href: "/features/accounting" },
    { name: "Compliance & Documents", href: "/features/compliance" },
    { name: "AI Phone Agent", href: "/#features" },
  ],
  solutions: [
    { name: "Apartment Complexes", href: "/properties" },
    { name: "Commercial Properties", href: "/properties" },
    { name: "Warehouses & Industrial", href: "/properties" },
    { name: "Office Buildings", href: "/properties" },
    { name: "Mixed-Use Properties", href: "/properties" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/#contact" },
    { name: "Pricing", href: "/#pricing" },
    { name: "Careers", href: "/about" },
    { name: "Blog", href: "/about" },
  ],
  resources: [
    { name: "Help Center", href: "/#contact" },
    { name: "API Documentation", href: "/#contact" },
    { name: "Integration Partners", href: "/#contact" },
    { name: "Case Studies", href: "/about" },
    { name: "Webinars", href: "/#contact" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-400 to-forest-600 flex items-center justify-center">
                <Warehouse className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl text-white">Property</span>
                <span className="font-bold text-xl text-forest-400">Ops</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-xs">
              The all-in-one property management operations platform. Manage everything from maintenance to accounting with AI-powered automation.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href={`tel:${AIVA_PHONE.replace(/[^0-9]/g, '')}`}
                className="flex items-center space-x-3 text-gray-400 hover:text-forest-400 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{AIVA_PHONE}</span>
              </a>
              <a
                href="mailto:hello@propertyops.com"
                className="flex items-center space-x-3 text-gray-400 hover:text-forest-400 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>hello@propertyops.com</span>
              </a>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-5 h-5" />
                <span>Houston, TX</span>
              </div>
            </div>
          </div>

          {/* Features Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Features</h4>
            <ul className="space-y-3">
              {footerLinks.features.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-forest-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-3">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-forest-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-forest-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-forest-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold text-white mb-1">Stay Updated</h4>
              <p className="text-gray-400 text-sm">Get product updates and property management tips.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-forest-500 to-forest-700 text-white rounded-r-xl font-semibold hover:shadow-lg transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center gap-2 text-gray-400 text-sm">
              <span>© {new Date().getFullYear()} PropertyOps. All rights reserved.</span>
              <span className="hidden md:inline">•</span>
              <div className="flex items-center gap-4">
                <Link href="/privacy" className="hover:text-forest-400 transition-colors">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-forest-400 transition-colors">Terms of Service</Link>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-forest-500 hover:text-white transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
