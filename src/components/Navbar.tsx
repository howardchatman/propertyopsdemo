"use client";

import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Phone,
  Building2,
  ChevronDown,
  LayoutDashboard,
  Users,
  Wrench,
  FileText,
  DollarSign,
  Warehouse
} from "lucide-react";
import Link from "next/link";

const AIVA_PHONE = "(713) 999-2094";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDemoDropdownOpen, setIsDemoDropdownOpen] = useState(false);
  const [isFeaturesDropdownOpen, setIsFeaturesDropdownOpen] = useState(false);
  const demoDropdownRef = useRef<HTMLDivElement>(null);
  const featuresDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (demoDropdownRef.current && !demoDropdownRef.current.contains(event.target as Node)) {
        setIsDemoDropdownOpen(false);
      }
      if (featuresDropdownRef.current && !featuresDropdownRef.current.contains(event.target as Node)) {
        setIsFeaturesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "Properties", href: "/properties" },
    { name: "Pricing", href: "/#pricing" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/#contact" },
  ];

  const featureLinks = [
    { name: "Property Management", href: "/features/properties", icon: Building2, desc: "Manage all property types" },
    { name: "Maintenance Tracking", href: "/features/maintenance", icon: Wrench, desc: "Work orders & scheduling" },
    { name: "Accounting & Invoices", href: "/features/accounting", icon: DollarSign, desc: "Financial management" },
    { name: "Compliance & Documents", href: "/features/compliance", icon: FileText, desc: "Regulatory compliance" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg"
          : "bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center shadow-lg">
              <Warehouse className="w-7 h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl text-gray-900">Property</span>
              <span className="font-bold text-xl text-forest-600">Ops</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Features Dropdown */}
            <div className="relative" ref={featuresDropdownRef}>
              <button
                onClick={() => setIsFeaturesDropdownOpen(!isFeaturesDropdownOpen)}
                className="flex items-center space-x-1 text-gray-600 font-medium hover:text-forest-600 transition-colors"
              >
                <span>Features</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isFeaturesDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {isFeaturesDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  {featureLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="flex items-center space-x-3 px-4 py-3 hover:bg-forest-50 transition-colors"
                      onClick={() => setIsFeaturesDropdownOpen(false)}
                    >
                      <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center">
                        <link.icon className="w-5 h-5 text-forest-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{link.name}</p>
                        <p className="text-xs text-gray-500">{link.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-600 font-medium hover:text-forest-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}

            {/* Demo Dropdown */}
            <div className="relative" ref={demoDropdownRef}>
              <button
                onClick={() => setIsDemoDropdownOpen(!isDemoDropdownOpen)}
                className="flex items-center space-x-1 text-gray-600 font-medium hover:text-forest-600 transition-colors"
              >
                <span>Demo</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isDemoDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {isDemoDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  <Link
                    href="/demo/admin"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-forest-50 transition-colors"
                    onClick={() => setIsDemoDropdownOpen(false)}
                  >
                    <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center">
                      <LayoutDashboard className="w-5 h-5 text-gold-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Admin Dashboard</p>
                      <p className="text-xs text-gray-500">Manage properties & operations</p>
                    </div>
                  </Link>
                  <Link
                    href="/demo/tenant"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-forest-50 transition-colors"
                    onClick={() => setIsDemoDropdownOpen(false)}
                  >
                    <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center">
                      <Users className="w-5 h-5 text-forest-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Tenant Portal</p>
                      <p className="text-xs text-gray-500">Pay rent & request maintenance</p>
                    </div>
                  </Link>
                  <Link
                    href="/demo/vendor"
                    className="flex items-center space-x-3 px-4 py-3 hover:bg-forest-50 transition-colors"
                    onClick={() => setIsDemoDropdownOpen(false)}
                  >
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Wrench className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Vendor Portal</p>
                      <p className="text-xs text-gray-500">View work orders & invoicing</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${AIVA_PHONE.replace(/[^0-9]/g, '')}`}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-forest-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">{AIVA_PHONE}</span>
            </a>
            <Link
              href="/schedule"
              className="px-6 py-2.5 bg-gradient-to-r from-forest-500 to-forest-700 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-forest-500/25 transition-all"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white rounded-2xl shadow-xl mt-2 p-6 absolute left-4 right-4 border border-gray-100">
            <div className="flex flex-col space-y-4">
              {/* Features Section */}
              <div className="border-b border-gray-100 pb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Features</p>
                {featureLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="flex items-center space-x-3 py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <link.icon className="w-5 h-5 text-forest-600" />
                    <span className="text-gray-600 font-medium">{link.name}</span>
                  </Link>
                ))}
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-forest-600 font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* Mobile Demo Links */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Demo</p>
                <Link
                  href="/demo/admin"
                  className="flex items-center space-x-3 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <LayoutDashboard className="w-5 h-5 text-gold-600" />
                  <span className="text-gray-600 font-medium">Admin Dashboard</span>
                </Link>
                <Link
                  href="/demo/tenant"
                  className="flex items-center space-x-3 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Users className="w-5 h-5 text-forest-600" />
                  <span className="text-gray-600 font-medium">Tenant Portal</span>
                </Link>
                <Link
                  href="/demo/vendor"
                  className="flex items-center space-x-3 py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Wrench className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-600 font-medium">Vendor Portal</span>
                </Link>
              </div>

              <hr className="my-2" />
              <a
                href={`tel:${AIVA_PHONE.replace(/[^0-9]/g, '')}`}
                className="flex items-center space-x-2 text-gray-600 py-2"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">{AIVA_PHONE}</span>
              </a>
              <Link
                href="/schedule"
                className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-forest-500 to-forest-700 text-white rounded-lg font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
