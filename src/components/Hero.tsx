"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Warehouse,
  Home,
  Building,
  Factory,
  ArrowRight,
  Play,
  CheckCircle,
  Phone,
  Bot,
  Sparkles
} from "lucide-react";
import Link from "next/link";

const AIVA_PHONE = "(713) 999-2094";

const propertyTypes = [
  { icon: Building2, label: "Office Buildings" },
  { icon: Warehouse, label: "Warehouses" },
  { icon: Home, label: "Apartments" },
  { icon: Building, label: "Commercial" },
  { icon: Factory, label: "Industrial" },
];

const stats = [
  { value: "500K+", label: "Units Managed" },
  { value: "99.2%", label: "Occupancy Rate" },
  { value: "$2.1B", label: "Revenue Processed" },
  { value: "24/7", label: "AI Support" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-gray-50 via-white to-forest-50 pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-forest-100/40 to-gold-100/40 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-forest-100/30 to-transparent rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/4" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,139,34,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,139,34,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-forest-100 text-forest-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Property Management</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              The All-in-One{" "}
              <span className="gradient-text">Property Operations</span>{" "}
              Platform
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Manage warehouses, offices, apartments, and commercial spaces with
              AI-powered automation. Handle accounting, maintenance, vendors,
              compliance, and tenant communications — all in one place.
            </p>

            {/* Feature Checks */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                "Property Management",
                "Maintenance Tracking",
                "AI Phone Agent",
                "Accounting & Invoicing",
                "Tenant Portal",
                "Vendor Management"
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center space-x-2"
                >
                  <CheckCircle className="w-5 h-5 text-forest-500 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href="/schedule"
                className="group flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-forest-500 to-forest-700 text-white rounded-xl font-semibold shadow-lg shadow-forest-500/25 hover:shadow-xl hover:shadow-forest-500/30 transition-all"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="group flex items-center justify-center space-x-2 px-8 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-forest-500 hover:text-forest-600 transition-all">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* AI Call Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-gold-500 to-gold-600 rounded-2xl p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Talk to AIVA</p>
                    <p className="text-white/80 text-sm">Our AI Property Assistant</p>
                  </div>
                </div>
                <a
                  href={`tel:${AIVA_PHONE.replace(/[^0-9]/g, '')}`}
                  className="flex items-center space-x-2 bg-white text-gold-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{AIVA_PHONE}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Dashboard Card */}
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-forest-500/10 border border-gray-100 overflow-hidden">
              {/* Dashboard Header */}
              <div className="bg-gradient-to-r from-forest-600 to-forest-700 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <Warehouse className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">PropertyOps Dashboard</p>
                      <p className="text-white/70 text-sm">Real-time Overview</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 space-y-4">
                {/* Stats Row */}
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { label: "Properties", value: "127", color: "forest" },
                    { label: "Tenants", value: "2,450", color: "blue" },
                    { label: "Work Orders", value: "43", color: "gold" },
                    { label: "Revenue", value: "$1.2M", color: "green" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className={`p-3 rounded-xl ${
                        stat.color === "forest" ? "bg-forest-50" :
                        stat.color === "blue" ? "bg-blue-50" :
                        stat.color === "gold" ? "bg-gold-50" :
                        "bg-green-50"
                      }`}
                    >
                      <p className={`text-xl font-bold ${
                        stat.color === "forest" ? "text-forest-600" :
                        stat.color === "blue" ? "text-blue-600" :
                        stat.color === "gold" ? "text-gold-600" :
                        "text-green-600"
                      }`}>{stat.value}</p>
                      <p className="text-xs text-gray-500">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Recent Activity</p>
                  <div className="space-y-2">
                    {[
                      { text: "New maintenance request - Unit 412", time: "2 min ago", color: "gold" },
                      { text: "Rent payment received - $2,450", time: "15 min ago", color: "green" },
                      { text: "Lease renewal signed - Suite 8B", time: "1 hr ago", color: "forest" },
                    ].map((activity, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-2 h-2 rounded-full ${
                            activity.color === "gold" ? "bg-gold-500" :
                            activity.color === "green" ? "bg-green-500" :
                            "bg-forest-500"
                          }`} />
                          <span className="text-sm text-gray-600">{activity.text}</span>
                        </div>
                        <span className="text-xs text-gray-400">{activity.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-xl p-4 border border-gray-100"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">99.2%</p>
                  <p className="text-xs text-gray-500">Occupancy Rate</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute -top-4 -right-4 bg-gradient-to-r from-forest-500 to-forest-600 rounded-xl shadow-xl p-4 text-white"
            >
              <div className="flex items-center space-x-3">
                <Bot className="w-8 h-8" />
                <div>
                  <p className="font-semibold">AIVA Active</p>
                  <p className="text-xs text-white/80">Handling 12 calls</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Property Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16"
        >
          <p className="text-center text-gray-500 text-sm mb-6">
            MANAGE ALL PROPERTY TYPES IN ONE PLATFORM
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {propertyTypes.map((type, index) => (
              <motion.div
                key={type.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="flex items-center space-x-2 px-4 py-2 bg-white rounded-full border border-gray-200 shadow-sm hover:border-forest-500 hover:shadow-md transition-all"
              >
                <type.icon className="w-5 h-5 text-forest-600" />
                <span className="text-gray-700 font-medium">{type.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + index * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-forest-600">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
