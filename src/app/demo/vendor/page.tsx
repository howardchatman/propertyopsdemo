"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Wrench,
  DollarSign,
  FileText,
  Bell,
  Phone,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  Download,
  MessageSquare,
  Camera,
  Menu,
  X,
  MapPin,
  ClipboardCheck,
  Truck,
  Star,
  TrendingUp,
  CircleDollarSign,
  Timer,
  Send,
  Plus,
  ChevronRight,
  Eye,
} from "lucide-react";

// Mock vendor data
const vendorInfo = {
  name: "ABC Mechanical Services",
  contact: "Mike Johnson",
  email: "mike@abcmechanical.com",
  phone: "(555) 789-0123",
  specialty: "HVAC & Mechanical",
  rating: 4.8,
  totalJobs: 47,
  activeJobs: 3,
  status: "Approved Vendor",
  insuranceExpiry: "June 30, 2026",
  licenseNumber: "HVAC-12345-TX",
};

// Mock work orders
const workOrders = [
  {
    id: "WO-1234",
    title: "HVAC Repair - Unit 12B",
    property: "Harbor View Apartments",
    address: "456 Marina Boulevard, Houston, TX",
    priority: "High",
    status: "In Progress",
    dueDate: "Jan 17, 2026",
    description: "AC unit not cooling. Tenant reports warm air coming from vents. Unit is a 2-ton split system, approximately 8 years old.",
    notes: "Parts ordered - compressor capacitor. ETA Thursday.",
    createdDate: "Jan 15, 2026",
    contact: "Sarah Martinez",
    contactPhone: "(555) 234-5678",
    accessInstructions: "Tenant will be home. Ring doorbell.",
    estimatedHours: 3,
    budget: 450,
  },
  {
    id: "WO-1235",
    title: "Annual HVAC Maintenance",
    property: "Riverside Office Complex",
    address: "123 Commerce Drive, Houston, TX",
    priority: "Medium",
    status: "Scheduled",
    dueDate: "Jan 22, 2026",
    description: "Quarterly preventive maintenance for rooftop HVAC units (3 units). Include filter replacement, coil cleaning, and system inspection.",
    notes: "",
    createdDate: "Jan 10, 2026",
    contact: "Building Manager",
    contactPhone: "(555) 123-4567",
    accessInstructions: "Check in at front desk. Roof access key at security.",
    estimatedHours: 6,
    budget: 850,
  },
  {
    id: "WO-1236",
    title: "Heating System Check - Unit 3A",
    property: "Sunset Gardens Apartments",
    address: "321 Park Lane, Houston, TX",
    priority: "Low",
    status: "Pending",
    dueDate: "Jan 25, 2026",
    description: "Tenant reports heating is working but making unusual noise. Inspect and diagnose.",
    notes: "",
    createdDate: "Jan 16, 2026",
    contact: "James Wilson",
    contactPhone: "(555) 456-7890",
    accessInstructions: "Permission to enter if not home. Lockbox code: 4521",
    estimatedHours: 2,
    budget: 200,
  },
];

// Mock completed jobs for payment
const completedJobs = [
  { id: "WO-1198", title: "HVAC Repair - Suite 300", property: "Riverside Office Complex", completedDate: "Jan 5, 2026", amount: 375, invoiceStatus: "Paid" },
  { id: "WO-1185", title: "Furnace Replacement", property: "Harbor View Apartments", completedDate: "Dec 28, 2025", amount: 2850, invoiceStatus: "Paid" },
  { id: "WO-1172", title: "AC Tune-up", property: "Sunset Gardens Apartments", completedDate: "Dec 15, 2025", amount: 175, invoiceStatus: "Pending" },
];

// Mock invoice data
const invoices = [
  { id: "INV-2026-001", workOrder: "WO-1198", amount: 375, status: "Paid", dueDate: "Jan 20, 2026", paidDate: "Jan 10, 2026" },
  { id: "INV-2025-089", workOrder: "WO-1185", amount: 2850, status: "Paid", dueDate: "Jan 15, 2026", paidDate: "Jan 8, 2026" },
  { id: "INV-2025-085", workOrder: "WO-1172", amount: 175, status: "Pending", dueDate: "Jan 30, 2026", paidDate: null },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

const getPriorityBadge = (priority: string) => {
  switch (priority) {
    case "High":
      return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">High Priority</span>;
    case "Medium":
      return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">Medium</span>;
    case "Low":
      return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Low</span>;
    default:
      return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">{priority}</span>;
  }
};

const getStatusBadge = (status: string) => {
  switch (status) {
    case "In Progress":
      return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">In Progress</span>;
    case "Scheduled":
      return <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">Scheduled</span>;
    case "Pending":
      return <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">Pending</span>;
    case "Completed":
      return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center"><CheckCircle className="w-3 h-3 mr-1" />Completed</span>;
    default:
      return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">{status}</span>;
  }
};

const sidebarItems = [
  { name: "Dashboard", icon: Wrench, active: true },
  { name: "Work Orders", icon: ClipboardCheck, count: 3 },
  { name: "Schedule", icon: Calendar },
  { name: "Invoicing", icon: CircleDollarSign, count: 1 },
  { name: "Documents", icon: FileText },
  { name: "Messages", icon: MessageSquare },
];

export default function VendorPortal() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<typeof workOrders[0] | null>(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  // Calculate stats
  const pendingInvoices = invoices.filter(inv => inv.status === "Pending").reduce((sum, inv) => sum + inv.amount, 0);
  const monthlyEarnings = invoices.filter(inv => inv.status === "Paid").reduce((sum, inv) => sum + inv.amount, 0);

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
              <Truck className="w-5 h-5 text-forest-600" />
              <h1 className="text-lg md:text-xl font-bold text-gray-900">Vendor Portal</h1>
            </div>
            <span className="hidden sm:inline px-2 py-1 bg-forest-100 text-forest-700 text-xs font-medium rounded-full">Demo</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-white font-semibold">
                AB
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">{vendorInfo.name}</p>
                <p className="text-xs text-gray-500">{vendorInfo.specialty}</p>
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

            {/* Vendor Info Card */}
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-4 mb-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold text-sm">{vendorInfo.name}</p>
                <div className="flex items-center space-x-1 bg-white/20 px-2 py-0.5 rounded-full">
                  <Star className="w-3 h-3 text-gold-400 fill-gold-400" />
                  <span className="text-xs font-medium">{vendorInfo.rating}</span>
                </div>
              </div>
              <p className="text-xs opacity-80">{vendorInfo.specialty}</p>
              <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-xs">
                <span className="opacity-80">{vendorInfo.totalJobs} total jobs</span>
                <span className="bg-green-400 text-green-900 px-2 py-0.5 rounded-full font-medium">Active</span>
              </div>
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
              <p className="text-sm font-medium text-gray-900 mb-2">PropertyOps Support</p>
              <p className="text-xs text-gray-600 mb-3">Questions about a work order?</p>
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
          {/* Welcome */}
          <div className="mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">Welcome, {vendorInfo.contact}!</h2>
            <p className="text-gray-500 text-sm">Here&apos;s your work order overview.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <ClipboardCheck className="w-5 h-5 text-orange-600" />
                </div>
                <span className="text-orange-600 text-xs font-medium">Active</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{vendorInfo.activeJobs}</p>
              <p className="text-xs text-gray-500">Open Work Orders</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-green-600 text-xs font-medium flex items-center">
                  <TrendingUp className="w-3 h-3 mr-0.5" /> +5
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">{vendorInfo.totalJobs}</p>
              <p className="text-xs text-gray-500">Jobs Completed</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-forest-600" />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(monthlyEarnings)}</p>
              <p className="text-xs text-gray-500">This Month</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <div className="w-10 h-10 rounded-lg bg-gold-100 flex items-center justify-center">
                  <CircleDollarSign className="w-5 h-5 text-gold-600" />
                </div>
                {pendingInvoices > 0 && (
                  <span className="text-gold-600 text-xs font-medium">Pending</span>
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(pendingInvoices)}</p>
              <p className="text-xs text-gray-500">Outstanding</p>
            </div>
          </div>

          {/* Active Work Orders */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6">
            <div className="p-4 md:p-5 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-gray-900">Active Work Orders</h3>
                <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">{workOrders.length} assigned</span>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {workOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setSelectedWorkOrder(order)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-xs font-mono text-gray-500">{order.id}</span>
                        {getPriorityBadge(order.priority)}
                        {getStatusBadge(order.status)}
                      </div>
                      <p className="font-medium text-gray-900">{order.title}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <Building2 className="w-4 h-4 mr-1" />
                      {order.property}
                    </span>
                    <span className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      Due: {order.dueDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="flex items-center text-xs text-gray-500">
                      <MapPin className="w-3 h-3 mr-1" />
                      {order.address}
                    </span>
                    <span className="text-sm font-semibold text-forest-600">{formatCurrency(order.budget)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {/* Recent Payments */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-5 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">Recent Invoices</h3>
                  <button className="text-forest-600 text-sm font-medium hover:text-forest-700">View All</button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {invoices.map((invoice) => (
                  <div key={invoice.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-mono text-gray-500">{invoice.id}</span>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                            invoice.status === "Paid"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {invoice.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">WO: {invoice.workOrder}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{formatCurrency(invoice.amount)}</p>
                        <p className="text-xs text-gray-500">
                          {invoice.status === "Paid" ? `Paid ${invoice.paidDate}` : `Due ${invoice.dueDate}`}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Completed This Month */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-5 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">Recently Completed</h3>
                  <button className="text-forest-600 text-sm font-medium hover:text-forest-700">View All</button>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {completedJobs.map((job) => (
                  <div key={job.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{job.title}</p>
                          <p className="text-xs text-gray-500">{job.property}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{formatCurrency(job.amount)}</p>
                        <p className="text-xs text-gray-500">{job.completedDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
            <button className="flex items-center space-x-2 p-4 bg-forest-600 text-white rounded-xl hover:bg-forest-700 transition-colors">
              <Plus className="w-5 h-5" />
              <span className="font-medium text-sm">Submit Invoice</span>
            </button>
            <button className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <Calendar className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">View Schedule</span>
            </button>
            <button className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <FileText className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Documents</span>
            </button>
            <button className="flex items-center space-x-2 p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <MessageSquare className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Messages</span>
            </button>
          </div>
        </div>
      </div>

      {/* Work Order Detail Modal */}
      {selectedWorkOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-mono text-gray-500">{selectedWorkOrder.id}</span>
                    {getPriorityBadge(selectedWorkOrder.priority)}
                    {getStatusBadge(selectedWorkOrder.status)}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedWorkOrder.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedWorkOrder(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              {/* Property Info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-forest-100 flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-5 h-5 text-forest-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{selectedWorkOrder.property}</p>
                    <p className="text-sm text-gray-500">{selectedWorkOrder.address}</p>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Due Date</p>
                  <p className="font-medium text-gray-900 flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                    {selectedWorkOrder.dueDate}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Budget</p>
                  <p className="font-medium text-forest-600 flex items-center">
                    <DollarSign className="w-4 h-4 mr-1 text-forest-400" />
                    {formatCurrency(selectedWorkOrder.budget)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Estimated Hours</p>
                  <p className="font-medium text-gray-900 flex items-center">
                    <Timer className="w-4 h-4 mr-2 text-gray-400" />
                    {selectedWorkOrder.estimatedHours} hours
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Created</p>
                  <p className="font-medium text-gray-900">{selectedWorkOrder.createdDate}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-1">Description</p>
                <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{selectedWorkOrder.description}</p>
              </div>

              {/* Contact Info */}
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <p className="text-xs text-blue-600 font-medium mb-2">Contact Information</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{selectedWorkOrder.contact}</p>
                    <p className="text-sm text-gray-600">{selectedWorkOrder.contactPhone}</p>
                  </div>
                  <a
                    href={`tel:${selectedWorkOrder.contactPhone}`}
                    className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Phone className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Access Instructions */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-4">
                <p className="text-xs text-yellow-700 font-medium mb-1">Access Instructions</p>
                <p className="text-sm text-gray-700">{selectedWorkOrder.accessInstructions}</p>
              </div>

              {/* Notes */}
              {selectedWorkOrder.notes && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Your Notes</p>
                  <p className="text-sm text-gray-700 bg-gray-50 rounded-lg p-3">{selectedWorkOrder.notes}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <button
                  onClick={() => {
                    setSelectedWorkOrder(null);
                    setShowUpdateModal(true);
                  }}
                  className="flex-1 py-3 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 transition-colors flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Update Status</span>
                </button>
                <button className="flex-1 py-3 border border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Add Photos</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Update Status Modal */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900">Update Work Order</h3>
                <button
                  onClick={() => setShowUpdateModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500">
                    <option>In Progress</option>
                    <option>Parts Ordered</option>
                    <option>Scheduled for Return Visit</option>
                    <option>Completed</option>
                    <option>On Hold - Awaiting Approval</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Add Notes</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500 resize-none"
                    placeholder="Add any notes about the work performed..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hours Worked</label>
                  <input
                    type="number"
                    step="0.5"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500"
                    placeholder="0.0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Add Photos</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:border-forest-300 transition-colors cursor-pointer">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Click to upload photos</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowUpdateModal(false)}
                className="w-full py-3 bg-forest-600 text-white rounded-xl font-semibold hover:bg-forest-700 transition-colors mt-6"
              >
                Save Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
