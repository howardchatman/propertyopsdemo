"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Wrench,
  DollarSign,
  FileText,
  Users,
  Bot,
  Shield,
  BarChart3,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Building2,
    title: "Property Management",
    description: "Manage all property types from a single dashboard. Track occupancy, leases, and property details effortlessly.",
    benefits: ["Multi-property support", "Lease tracking", "Unit management", "Occupancy analytics"],
    color: "forest"
  },
  {
    icon: Wrench,
    title: "Maintenance Tracking",
    description: "Streamline work orders from request to completion. Assign vendors, track progress, and maintain history.",
    benefits: ["Work order automation", "Vendor assignment", "Photo documentation", "Priority scheduling"],
    color: "gold"
  },
  {
    icon: DollarSign,
    title: "Accounting & Invoicing",
    description: "Complete financial management with automated rent collection, expense tracking, and reporting.",
    benefits: ["Automated billing", "Payment processing", "Expense categorization", "Financial reports"],
    color: "green"
  },
  {
    icon: FileText,
    title: "Compliance & Documents",
    description: "Stay compliant with automated tracking of inspections, certifications, and regulatory requirements.",
    benefits: ["Document storage", "Expiration alerts", "Audit trails", "E-signatures"],
    color: "blue"
  },
  {
    icon: Users,
    title: "Tenant & Vendor Portals",
    description: "Self-service portals for tenants to pay rent and submit requests, and vendors to manage work orders.",
    benefits: ["Online payments", "Maintenance requests", "Communication hub", "Document access"],
    color: "purple"
  },
  {
    icon: Bot,
    title: "AI Phone Agent (AIVA)",
    description: "24/7 AI assistant that answers calls, routes inquiries, schedules appointments, and handles emergencies.",
    benefits: ["24/7 availability", "Call routing", "Appointment booking", "Issue escalation"],
    color: "forest"
  }
];

const getColorClasses = (color: string) => {
  const colors: Record<string, { bg: string; text: string; light: string; border: string }> = {
    forest: { bg: "bg-forest-500", text: "text-forest-600", light: "bg-forest-50", border: "border-forest-200" },
    gold: { bg: "bg-gold-500", text: "text-gold-600", light: "bg-gold-50", border: "border-gold-200" },
    green: { bg: "bg-green-500", text: "text-green-600", light: "bg-green-50", border: "border-green-200" },
    blue: { bg: "bg-blue-500", text: "text-blue-600", light: "bg-blue-50", border: "border-blue-200" },
    purple: { bg: "bg-purple-500", text: "text-purple-600", light: "bg-purple-50", border: "border-purple-200" },
  };
  return colors[color] || colors.forest;
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-forest-100 text-forest-700 rounded-full text-sm font-medium mb-4">
            Complete Solution
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to{" "}
            <span className="gradient-text">Manage Properties</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            PropertyOps brings all your property management operations into one powerful platform.
            From accounting to maintenance, we&apos;ve got you covered.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`group p-6 rounded-2xl border ${colors.border} hover:shadow-xl transition-all duration-300 card-hover`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 ${colors.light} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>

                {/* Benefits */}
                <ul className="space-y-2">
                  {feature.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center space-x-2">
                      <CheckCircle className={`w-4 h-4 ${colors.text} flex-shrink-0`} />
                      <span className="text-sm text-gray-600">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-forest-600 to-forest-700 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Clock, value: "75%", label: "Time Saved on Admin Tasks" },
              { icon: DollarSign, value: "40%", label: "Reduction in Late Payments" },
              { icon: Wrench, value: "3x", label: "Faster Maintenance Resolution" },
              { icon: Shield, value: "100%", label: "Compliance Tracking" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-gold-400" />
                </div>
                <p className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-forest-100 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/schedule"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-forest-500 to-forest-700 text-white rounded-xl font-semibold shadow-lg shadow-forest-500/25 hover:shadow-xl hover:shadow-forest-500/30 transition-all"
          >
            <span>See All Features</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
