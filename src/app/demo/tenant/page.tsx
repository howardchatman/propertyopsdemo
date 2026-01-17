"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Home,
  Wrench,
  DollarSign,
  FileText,
  Bell,
  User,
  Phone,
  Mail,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  Plus,
  CreditCard,
  Download,
  MessageSquare,
  Camera,
  Send,
  Menu,
  X,
  ChevronRight,
  Receipt,
  Key,
} from "lucide-react";

// Mock tenant data
const tenantInfo = {
  name: "Sarah Martinez",
  email: "sarah.martinez@email.com",
  phone: "(555) 234-5678",
  property: "Harbor View Apartments",
  unit: "Unit 12B",
  leaseStart: "August 1, 2024",
  leaseEnd: "July 31, 2025",
  monthlyRent: 1850,
  securityDeposit: 1850,
  balance: 0,
  nextPayment: "February 1, 2026",
};

// Mock payment history
const paymentHistory = [
  { id: 1, date: "Jan 1, 2026", amount: 1850, status: "paid", method: "Auto-Pay", confirmationNumber: "PAY-2026-0101" },
  { id: 2, date: "Dec 1, 2025", amount: 1850, status: "paid", method: "Auto-Pay", confirmationNumber: "PAY-2025-1201" },
  { id: 3, date: "Nov 1, 2025", amount: 1850, status: "paid", method: "Credit Card", confirmationNumber: "PAY-2025-1101" },
  { id: 4, date: "Oct 1, 2025", amount: 1850, status: "paid", method: "Auto-Pay", confirmationNumber: "PAY-2025-1001" },
];

// Mock maintenance requests
const maintenanceRequests = [
  { id: "MR-1234", title: "HVAC not cooling properly", status: "In Progress", date: "Jan 15, 2026", priority: "High", assignedTo: "ABC Mechanical", notes: "Parts ordered, technician scheduled for Thursday" },
  { id: "MR-1189", title: "Garbage disposal not working", status: "Completed", date: "Dec 20, 2025", priority: "Medium", assignedTo: "On-Site Maintenance", notes: "Reset and tested, working properly" },
  { id: "MR-1156", title: "Bathroom faucet leak", status: "Completed", date: "Nov 8, 2025", priority: "Low", assignedTo: "Quick Fix Plumbing", notes: "Replaced washer and gasket" },
];

// Mock documents
const documents = [
  { id: 1, name: "Lease Agreement", type: "PDF", date: "Aug 1, 2024", size: "2.4 MB" },
  { id: 2, name: "Move-in Inspection Report", type: "PDF", date: "Aug 1, 2024", size: "1.8 MB" },
  { id: 3, name: "Renters Insurance Certificate", type: "PDF", date: "Jul 28, 2024", size: "156 KB" },
  { id: 4, name: "Community Rules & Regulations", type: "PDF", date: "Aug 1, 2024", size: "890 KB" },
];

// Mock announcements
const announcements = [
  { id: 1, title: "Pool Maintenance Schedule", date: "Jan 15, 2026", message: "The pool will be closed for routine maintenance on January 20-21. We apologize for any inconvenience." },
  { id: 2, title: "Parking Lot Restriping", date: "Jan 10, 2026", message: "Parking lot restriping will occur this weekend. Please move vehicles by 8 AM Saturday." },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

const sidebarItems = [
  { name: "Dashboard", icon: Home, active: true, href: "#" },
  { name: "Pay Rent", icon: DollarSign, href: "#pay" },
  { name: "Maintenance", icon: Wrench, count: 1, href: "#maintenance" },
  { name: "Documents", icon: FileText, href: "#documents" },
  { name: "Messages", icon: MessageSquare, count: 2, href: "#messages" },
  { name: "My Lease", icon: Key, href: "#lease" },
];

export default function TenantPortal() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 md:space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-forest-600 transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Site</span>
            </Link>
            <div className="hidden sm:block h-6 w-px bg-gray-200" />
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-forest-600" />
              <h1 className="text-lg md:text-xl font-bold text-gray-900">Tenant Portal</h1>
            </div>
            <span className="hidden sm:inline px-2 py-1 bg-forest-100 text-forest-700 text-xs font-medium rounded-full">Demo</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-semibold">
                SM
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">{tenantInfo.name}</p>
                <p className="text-xs text-gray-500">{tenantInfo.unit}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex">
        {/* Sidebar */}
        <div className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-72 lg:w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          lg:transform-none lg:min-h-[calc(100vh-73px)]
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="p-4 h-full overflow-y-auto">
            <div className="flex items-center justify-between lg:hidden mb-4">
              <h2 className="font-bold text-gray-900">Menu</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Property Info Card */}
            <div className="bg-gradient-to-br from-forest-600 to-forest-700 rounded-xl p-4 mb-4 text-white">
              <p className="text-sm opacity-80 mb-1">Your Property</p>
              <p className="font-semibold">{tenantInfo.property}</p>
              <p className="text-sm opacity-80">{tenantInfo.unit}</p>
            </div>

            {sidebarItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setSidebarOpen(false)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg mb-1 transition-colors ${
                  item.active
                    ? "bg-forest-50 text-forest-700"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </div>
                {item.count && (
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                    item.active ? "bg-forest-200 text-forest-800" : "bg-gray-100 text-gray-600"
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            ))}

            {/* Contact Card */}
            <div className="mt-6 p-4 bg-gold-50 rounded-xl border border-gold-200">
              <p className="text-sm font-medium text-gray-900 mb-2">Need Help?</p>
              <p className="text-xs text-gray-600 mb-3">Call our 24/7 AI assistant AIVA</p>
              <a
                href="tel:713-999-2094"
                className="flex items-center justify-center space-x-2 w-full py-2 bg-gold-500 text-white rounded-lg text-sm font-medium hover:bg-gold-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>(713) 999-2094</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {/* Welcome & Quick Actions */}
          <div className="mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">Welcome back, {tenantInfo.name.split(" ")[0]}!</h2>
            <p className="text-gray-500 text-sm">Here&apos;s what&apos;s happening with your home.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-forest-600" />
                </div>
                {tenantInfo.balance === 0 ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(tenantInfo.balance)}</p>
              <p className="text-xs text-gray-500">Current Balance</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-gold-600" />
                </div>
              </div>
              <p className="text-lg font-bold text-gray-900">{tenantInfo.nextPayment}</p>
              <p className="text-xs text-gray-500">Next Payment Due</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-blue-600" />
                </div>
                <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">1 open</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">1</p>
              <p className="text-xs text-gray-500">Open Request</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Key className="w-5 h-5 text-purple-600" />
                </div>
              </div>
              <p className="text-lg font-bold text-gray-900">{tenantInfo.leaseEnd}</p>
              <p className="text-xs text-gray-500">Lease Expires</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <button
              onClick={() => setShowPaymentModal(true)}
              className="flex items-center space-x-2 p-4 bg-forest-600 text-white rounded-xl hover:bg-forest-700 transition-colors"
            >
              <CreditCard className="w-5 h-5" />
              <span className="font-medium text-sm">Pay Rent</span>
            </button>
            <button
              onClick={() => setShowMaintenanceModal(true)}
              className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <Wrench className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Request Repair</span>
            </button>
            <button className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <MessageSquare className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Send Message</span>
            </button>
            <button className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <FileText className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">View Lease</span>
            </button>
          </div>

          {/* Announcements */}
          {announcements.length > 0 && (
            <div className="bg-gold-50 border border-gold-200 rounded-xl p-4 mb-6">
              <div className="flex items-center space-x-2 mb-3">
                <Bell className="w-5 h-5 text-gold-600" />
                <h3 className="font-semibold text-gray-900">Community Announcements</h3>
              </div>
              {announcements.map((announcement, index) => (
                <div key={announcement.id} className={index > 0 ? "mt-3 pt-3 border-t border-gold-200" : ""}>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{announcement.title}</p>
                      <p className="text-xs text-gray-600 mt-1">{announcement.message}</p>
                    </div>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-4">{announcement.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {/* Maintenance Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-5 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">Maintenance Requests</h3>
                  <button
                    onClick={() => setShowMaintenanceModal(true)}
                    className="flex items-center space-x-1 text-forest-600 text-sm font-medium hover:text-forest-700"
                  >
                    <Plus className="w-4 h-4" />
                    <span>New Request</span>
                  </button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {maintenanceRequests.map((request) => (
                  <div key={request.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono text-gray-500">{request.id}</span>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            request.status === "Completed"
                              ? "bg-green-100 text-green-700"
                              : "bg-blue-100 text-blue-700"
                          }`}>
                            {request.status}
                          </span>
                        </div>
                        <p className="font-medium text-gray-900 text-sm mt-1">{request.title}</p>
                      </div>
                      <span className="text-xs text-gray-500">{request.date}</span>
                    </div>
                    {request.status !== "Completed" && (
                      <p className="text-xs text-gray-600 bg-gray-50 rounded p-2">{request.notes}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Payment History */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-5 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">Payment History</h3>
                  <button className="text-forest-600 text-sm font-medium hover:text-forest-700">View All</button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{formatCurrency(payment.amount)}</p>
                          <p className="text-xs text-gray-500">{payment.date} • {payment.method}</p>
                        </div>
                      </div>
                      <button className="p-2 text-gray-400 hover:text-forest-600 hover:bg-forest-50 rounded-lg">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Documents Section */}
          <div className="mt-4 md:mt-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 md:p-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Documents</h3>
                <button className="text-forest-600 text-sm font-medium hover:text-forest-700">View All</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4">
              {documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.date} • {doc.size}</p>
                    </div>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-forest-600 hover:bg-forest-50 rounded-lg">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Lease Info */}
          <div className="mt-4 md:mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6">
            <h3 className="font-bold text-gray-900 mb-4">Lease Information</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Monthly Rent</p>
                <p className="font-semibold text-gray-900">{formatCurrency(tenantInfo.monthlyRent)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Security Deposit</p>
                <p className="font-semibold text-gray-900">{formatCurrency(tenantInfo.securityDeposit)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Lease Start</p>
                <p className="font-semibold text-gray-900">{tenantInfo.leaseStart}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Lease End</p>
                <p className="font-semibold text-gray-900">{tenantInfo.leaseEnd}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Pay Rent</h3>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="bg-forest-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-gray-600 mb-1">Amount Due</p>
                <p className="text-3xl font-bold text-forest-700">{formatCurrency(tenantInfo.monthlyRent)}</p>
                <p className="text-xs text-gray-500 mt-1">Due: {tenantInfo.nextPayment}</p>
              </div>

              <div className="space-y-3 mb-6">
                <label className="flex items-center p-3 border border-forest-200 bg-forest-50 rounded-lg cursor-pointer">
                  <input type="radio" name="payment" className="mr-3" defaultChecked />
                  <CreditCard className="w-5 h-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Credit/Debit Card</p>
                    <p className="text-xs text-gray-500">Visa ending in 4242</p>
                  </div>
                </label>
                <label className="flex items-center p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="radio" name="payment" className="mr-3" />
                  <Receipt className="w-5 h-5 text-gray-600 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Bank Account (ACH)</p>
                    <p className="text-xs text-gray-500">Add a bank account</p>
                  </div>
                </label>
              </div>

              <button className="w-full py-3 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 transition-colors">
                Pay {formatCurrency(tenantInfo.monthlyRent)}
              </button>
              <p className="text-xs text-gray-500 text-center mt-3">
                Payments are secure and encrypted
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Maintenance Request Modal */}
      {showMaintenanceModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">New Maintenance Request</h3>
                <button
                  onClick={() => setShowMaintenanceModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Issue Type</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500">
                    <option>Select an issue type</option>
                    <option>Plumbing</option>
                    <option>Electrical</option>
                    <option>HVAC / Heating / Cooling</option>
                    <option>Appliance</option>
                    <option>Structural</option>
                    <option>Pest Control</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500">
                    <option>Normal - Can wait a few days</option>
                    <option>Urgent - Needs attention soon</option>
                    <option>Emergency - Safety hazard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500 resize-none"
                    placeholder="Please describe the issue in detail..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Add Photos (optional)</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-forest-300 transition-colors cursor-pointer">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Click to upload photos</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <input type="checkbox" id="permission" className="rounded border-gray-300" />
                  <label htmlFor="permission">I give permission to enter my unit if I&apos;m not home</label>
                </div>
              </div>

              <button className="w-full py-3 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 transition-colors mt-6 flex items-center justify-center space-x-2">
                <Send className="w-5 h-5" />
                <span>Submit Request</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
