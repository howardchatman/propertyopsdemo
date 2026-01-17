"use client";

import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Building2,
  Users,
  Wrench,
  Phone,
  Calendar,
  TrendingUp,
  Settings,
  Bell,
  Search,
  Plus,
  Eye,
  Edit,
  CheckCircle,
  Clock,
  ArrowLeft,
  Download,
  Filter,
  Menu,
  X,
  DollarSign,
  FileText,
  AlertTriangle,
  Home,
  Warehouse,
  Factory,
  ClipboardList,
  UserCheck,
  Truck,
  Shield,
  BarChart3,
} from "lucide-react";

// Mock data for properties
const mockProperties = [
  {
    id: 1,
    name: "Riverside Office Complex",
    address: "123 Commerce Drive, Houston, TX",
    type: "Commercial",
    units: 24,
    occupancy: 92,
    revenue: 185000,
    activeWorkOrders: 3,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&q=80",
  },
  {
    id: 2,
    name: "Harbor View Apartments",
    address: "456 Marina Boulevard, Houston, TX",
    type: "Residential",
    units: 48,
    occupancy: 96,
    revenue: 124000,
    activeWorkOrders: 7,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=200&q=80",
  },
  {
    id: 3,
    name: "Industrial Distribution Center",
    address: "789 Logistics Way, Houston, TX",
    type: "Warehouse",
    units: 8,
    occupancy: 100,
    revenue: 245000,
    activeWorkOrders: 2,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&q=80",
  },
  {
    id: 4,
    name: "Sunset Gardens Apartments",
    address: "321 Park Lane, Houston, TX",
    type: "Residential",
    units: 36,
    occupancy: 89,
    revenue: 98000,
    activeWorkOrders: 5,
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=200&q=80",
  },
];

// Mock data for work orders
const mockWorkOrders = [
  { id: "WO-1234", title: "HVAC Repair - Unit 12B", property: "Harbor View Apartments", priority: "High", status: "In Progress", assignedTo: "ABC Mechanical", dueDate: "Today", type: "Maintenance" },
  { id: "WO-1235", title: "Parking Lot Lighting", property: "Riverside Office Complex", priority: "Medium", status: "Scheduled", assignedTo: "City Electric Co.", dueDate: "Tomorrow", type: "Electrical" },
  { id: "WO-1236", title: "Loading Dock Door", property: "Industrial Distribution Center", priority: "High", status: "Pending Approval", assignedTo: "Unassigned", dueDate: "Jan 20", type: "Structural" },
  { id: "WO-1237", title: "Plumbing Leak - Unit 5A", property: "Sunset Gardens Apartments", priority: "Emergency", status: "In Progress", assignedTo: "Quick Fix Plumbing", dueDate: "Today", type: "Plumbing" },
  { id: "WO-1238", title: "Elevator Inspection", property: "Riverside Office Complex", priority: "Medium", status: "Scheduled", assignedTo: "SafeLift Services", dueDate: "Jan 22", type: "Compliance" },
];

// Mock data for tenants
const mockTenants = [
  { id: 1, name: "Acme Corporation", property: "Riverside Office Complex", unit: "Suite 200-204", rent: 8500, status: "current", leaseEnd: "Dec 2025", balance: 0 },
  { id: 2, name: "Sarah Martinez", property: "Harbor View Apartments", unit: "Unit 12B", rent: 1850, status: "current", leaseEnd: "Aug 2025", balance: 0 },
  { id: 3, name: "Global Logistics Inc", property: "Industrial Distribution Center", unit: "Warehouse A", rent: 45000, status: "current", leaseEnd: "Mar 2027", balance: 0 },
  { id: 4, name: "James Wilson", property: "Sunset Gardens Apartments", unit: "Unit 5A", rent: 1650, status: "late", leaseEnd: "Jun 2025", balance: 1650 },
  { id: 5, name: "Tech Startup Hub", property: "Riverside Office Complex", unit: "Suite 500", rent: 12000, status: "current", leaseEnd: "Nov 2026", balance: 0 },
];

// Mock data for vendors
const mockVendors = [
  { id: 1, name: "ABC Mechanical", specialty: "HVAC", rating: 4.8, activeJobs: 3, totalJobs: 47, status: "active" },
  { id: 2, name: "Quick Fix Plumbing", specialty: "Plumbing", rating: 4.9, activeJobs: 2, totalJobs: 89, status: "active" },
  { id: 3, name: "City Electric Co.", specialty: "Electrical", rating: 4.7, activeJobs: 1, totalJobs: 62, status: "active" },
  { id: 4, name: "SafeLift Services", specialty: "Elevators", rating: 5.0, activeJobs: 1, totalJobs: 23, status: "active" },
];

// Mock data for recent AI calls
const mockCalls = [
  { id: 1, caller: "Tenant - Unit 12B", duration: "3:24", type: "Maintenance Request", summary: "Reported HVAC not cooling properly", date: "Today, 2:30 PM", property: "Harbor View Apartments" },
  { id: 2, caller: "Vendor - ABC Mechanical", duration: "5:12", type: "Status Update", summary: "Parts ordered, will return Thursday", date: "Today, 11:15 AM", property: "Riverside Office" },
  { id: 3, caller: "Prospective Tenant", duration: "4:45", type: "Inquiry", summary: "Looking for 2BR apartment, scheduled tour", date: "Yesterday, 4:45 PM", property: "Sunset Gardens" },
];

// Mock compliance items
const mockCompliance = [
  { id: 1, item: "Fire Inspection", property: "Riverside Office Complex", dueDate: "Jan 25, 2026", status: "upcoming" },
  { id: 2, item: "Elevator Certification", property: "Riverside Office Complex", dueDate: "Jan 22, 2026", status: "scheduled" },
  { id: 3, item: "Fire Extinguisher Check", property: "Harbor View Apartments", dueDate: "Feb 1, 2026", status: "upcoming" },
  { id: 4, item: "Backflow Test", property: "Industrial Distribution Center", dueDate: "Jan 18, 2026", status: "overdue" },
];

const sidebarItems = [
  { name: "Dashboard", icon: LayoutDashboard, active: true },
  { name: "Properties", icon: Building2, count: mockProperties.length },
  { name: "Work Orders", icon: Wrench, count: mockWorkOrders.length },
  { name: "Tenants", icon: Users, count: mockTenants.length },
  { name: "Vendors", icon: Truck, count: mockVendors.length },
  { name: "Accounting", icon: DollarSign },
  { name: "Compliance", icon: Shield, count: 4 },
  { name: "AI Calls", icon: Phone, count: 8 },
  { name: "Reports", icon: BarChart3 },
  { name: "Settings", icon: Settings },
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
    case "Emergency":
      return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full flex items-center"><AlertTriangle className="w-3 h-3 mr-1" />Emergency</span>;
    case "High":
      return <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded-full">High</span>;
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
      return <span className="px-2 py-1 bg-forest-100 text-forest-700 text-xs font-medium rounded-full">Scheduled</span>;
    case "Pending Approval":
      return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">Pending</span>;
    case "Completed":
      return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center"><CheckCircle className="w-3 h-3 mr-1" />Done</span>;
    default:
      return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">{status}</span>;
  }
};

const getPropertyIcon = (type: string) => {
  switch (type) {
    case "Commercial":
      return Building2;
    case "Residential":
      return Home;
    case "Warehouse":
      return Warehouse;
    default:
      return Factory;
  }
};

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Calculate totals
  const totalUnits = mockProperties.reduce((sum, p) => sum + p.units, 0);
  const totalRevenue = mockProperties.reduce((sum, p) => sum + p.revenue, 0);
  const avgOccupancy = Math.round(mockProperties.reduce((sum, p) => sum + p.occupancy, 0) / mockProperties.length);
  const totalWorkOrders = mockWorkOrders.length;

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
              <h1 className="text-lg md:text-xl font-bold text-gray-900">PropertyOps Admin</h1>
            </div>
            <span className="hidden sm:inline px-2 py-1 bg-forest-100 text-forest-700 text-xs font-medium rounded-full">Demo</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="relative hidden md:block">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search properties, tenants..."
                className="pl-10 pr-4 py-2 bg-gray-100 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 w-48 lg:w-64"
              />
            </div>
            <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center text-white font-semibold">
              PM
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
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-4 md:p-6 overflow-x-hidden">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 mb-6 md:mb-8">
            <div className="bg-white rounded-xl p-3 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-forest-100 flex items-center justify-center">
                  <Building2 className="w-4 h-4 md:w-6 md:h-6 text-forest-600" />
                </div>
                <span className="text-forest-600 text-xs md:text-sm font-medium">{mockProperties.length} properties</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">{totalUnits}</h3>
              <p className="text-gray-500 text-xs md:text-sm">Total Units</p>
            </div>

            <div className="bg-white rounded-xl p-3 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-gold-100 flex items-center justify-center">
                  <DollarSign className="w-4 h-4 md:w-6 md:h-6 text-gold-600" />
                </div>
                <span className="text-forest-600 text-xs md:text-sm font-medium flex items-center">
                  <TrendingUp className="w-3 h-3 md:w-4 md:h-4 mr-0.5 md:mr-1" /> +8%
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</h3>
              <p className="text-gray-500 text-xs md:text-sm">Monthly Revenue</p>
            </div>

            <div className="bg-white rounded-xl p-3 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-blue-100 flex items-center justify-center">
                  <UserCheck className="w-4 h-4 md:w-6 md:h-6 text-blue-600" />
                </div>
                <span className="text-forest-600 text-xs md:text-sm font-medium flex items-center">
                  <TrendingUp className="w-3 h-3 md:w-4 md:h-4 mr-0.5 md:mr-1" /> +2%
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">{avgOccupancy}%</h3>
              <p className="text-gray-500 text-xs md:text-sm">Avg Occupancy</p>
            </div>

            <div className="bg-white rounded-xl p-3 md:p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2 md:mb-4">
                <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-orange-100 flex items-center justify-center">
                  <Wrench className="w-4 h-4 md:w-6 md:h-6 text-orange-600" />
                </div>
                <span className="text-orange-600 text-xs md:text-sm font-medium">2 urgent</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900">{totalWorkOrders}</h3>
              <p className="text-gray-500 text-xs md:text-sm">Open Work Orders</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6 md:mb-8">
            <button className="flex items-center space-x-2 p-3 md:p-4 bg-forest-600 text-white rounded-xl hover:bg-forest-700 transition-colors">
              <Plus className="w-5 h-5" />
              <span className="font-medium text-sm">New Work Order</span>
            </button>
            <button className="flex items-center space-x-2 p-3 md:p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <Users className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Add Tenant</span>
            </button>
            <button className="flex items-center space-x-2 p-3 md:p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <FileText className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">Create Invoice</span>
            </button>
            <button className="flex items-center space-x-2 p-3 md:p-4 bg-white border border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
              <BarChart3 className="w-5 h-5 text-forest-600" />
              <span className="font-medium text-sm">View Reports</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
            {/* Properties Overview */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <h2 className="text-base md:text-lg font-bold text-gray-900">Properties Overview</h2>
                  <div className="flex items-center space-x-2">
                    <button className="flex items-center space-x-1 md:space-x-2 px-2 md:px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm">
                      <Filter className="w-4 h-4" />
                      <span>Filter</span>
                    </button>
                    <button className="flex items-center space-x-1 md:space-x-2 px-3 md:px-4 py-1.5 md:py-2 bg-forest-500 text-white rounded-lg text-xs md:text-sm font-medium hover:bg-forest-600 transition-colors">
                      <Plus className="w-4 h-4" />
                      <span>Add Property</span>
                    </button>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {mockProperties.map((property) => {
                  const PropertyIcon = getPropertyIcon(property.type);
                  return (
                    <div key={property.id} className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start space-x-3">
                        <img src={property.image} alt={property.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="font-medium text-gray-900 text-sm truncate">{property.name}</p>
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full flex items-center">
                                  <PropertyIcon className="w-3 h-3 mr-1" />
                                  {property.type}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 truncate">{property.address}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="font-semibold text-forest-600 text-sm">{property.occupancy}%</p>
                              <p className="text-xs text-gray-500">occupancy</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span>{property.units} units</span>
                              <span>{formatCurrency(property.revenue)}/mo</span>
                            </div>
                            {property.activeWorkOrders > 0 && (
                              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs rounded-full">
                                {property.activeWorkOrders} work orders
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Work Orders */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-base md:text-lg font-bold text-gray-900">Active Work Orders</h2>
                  <button className="text-forest-600 text-xs md:text-sm font-medium hover:text-forest-700">View All</button>
                </div>
              </div>
              <div className="divide-y divide-gray-100 max-h-[400px] overflow-y-auto">
                {mockWorkOrders.map((order) => (
                  <div key={order.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="text-xs font-mono text-gray-500">{order.id}</span>
                        <p className="font-medium text-gray-900 text-sm mt-0.5">{order.title}</p>
                      </div>
                      {getPriorityBadge(order.priority)}
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{order.property}</p>
                    <div className="flex items-center justify-between">
                      {getStatusBadge(order.status)}
                      <span className="text-xs text-gray-500">Due: {order.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Compliance & Tenants Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-6">
            {/* Compliance Alerts */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-red-100 flex items-center justify-center">
                      <Shield className="w-4 h-4 md:w-5 md:h-5 text-red-600" />
                    </div>
                    <div>
                      <h2 className="text-base md:text-lg font-bold text-gray-900">Compliance Alerts</h2>
                      <p className="text-xs text-gray-500">Upcoming inspections & certifications</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-100">
                {mockCompliance.map((item) => (
                  <div key={item.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{item.item}</p>
                        <p className="text-xs text-gray-500">{item.property}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          item.status === "overdue" ? "bg-red-100 text-red-700" :
                          item.status === "scheduled" ? "bg-forest-100 text-forest-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {item.status === "overdue" ? "Overdue" : item.dueDate}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Tenant Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-4 md:p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Users className="w-4 h-4 md:w-5 md:h-5 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-base md:text-lg font-bold text-gray-900">Tenant Overview</h2>
                      <p className="text-xs text-gray-500">{mockTenants.length} active tenants</p>
                    </div>
                  </div>
                  <button className="text-forest-600 text-xs md:text-sm font-medium hover:text-forest-700">View All</button>
                </div>
              </div>
              <div className="divide-y divide-gray-100 max-h-[300px] overflow-y-auto">
                {mockTenants.slice(0, 4).map((tenant) => (
                  <div key={tenant.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest-400 to-forest-600 flex items-center justify-center text-white font-medium text-sm">
                          {tenant.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{tenant.name}</p>
                          <p className="text-xs text-gray-500">{tenant.property} • {tenant.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900 text-sm">{formatCurrency(tenant.rent)}/mo</p>
                        {tenant.status === "late" ? (
                          <span className="text-xs text-red-600">Balance: {formatCurrency(tenant.balance)}</span>
                        ) : (
                          <span className="text-xs text-forest-600">Current</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Calls Section */}
          <div className="mt-4 md:mt-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 md:p-6 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gold-100 flex items-center justify-center">
                    <Phone className="w-4 h-4 md:w-5 md:h-5 text-gold-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-lg font-bold text-gray-900">Recent AIVA Calls</h2>
                    <p className="text-xs md:text-sm text-gray-500">AI-handled calls today</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 px-3 py-1.5 md:py-2 text-gray-600 hover:bg-gray-50 rounded-lg text-xs md:text-sm self-start sm:self-auto">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-100">
              {mockCalls.map((call) => (
                <div key={call.id} className="p-3 md:p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start md:items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 md:space-x-4">
                      <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-4 h-4 md:w-5 md:h-5 text-gold-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{call.caller}</p>
                        <p className="text-xs text-gray-500">{call.date} • {call.property}</p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-1 sm:space-y-0 sm:space-x-4">
                      <span className="text-xs md:text-sm text-gray-600">{call.duration}</span>
                      <span className="px-2 py-0.5 md:py-1 bg-forest-100 text-forest-700 text-[10px] md:text-xs font-medium rounded-full">
                        {call.type}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-xs md:text-sm text-gray-600 ml-10 md:ml-14">{call.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vendors Section */}
          <div className="mt-4 md:mt-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 md:p-6 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-purple-100 flex items-center justify-center">
                    <Truck className="w-4 h-4 md:w-5 md:h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-base md:text-lg font-bold text-gray-900">Active Vendors</h2>
                    <p className="text-xs md:text-sm text-gray-500">{mockVendors.length} vendors on contract</p>
                  </div>
                </div>
                <button className="flex items-center space-x-2 px-3 md:px-4 py-1.5 md:py-2 bg-forest-500 text-white rounded-lg text-xs md:text-sm font-medium hover:bg-forest-600 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Add Vendor</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
              {mockVendors.map((vendor) => (
                <div key={vendor.id} className="p-4 border border-gray-100 rounded-xl hover:shadow-md transition-all">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium text-gray-900">{vendor.name}</p>
                      <p className="text-xs text-gray-500">{vendor.specialty}</p>
                    </div>
                    <span className="flex items-center text-gold-500 text-sm">
                      ★ {vendor.rating}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{vendor.activeJobs} active jobs</span>
                    <span className="text-gray-400">{vendor.totalJobs} total</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
