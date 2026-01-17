"use client";

import { useState, useEffect, useRef } from "react";
import { RetellWebClient } from "retell-client-js-sdk";
import {
  MessageSquare,
  X,
  Send,
  Phone,
  PhoneOff,
  Calendar,
  Building2,
  Sparkles,
  Bot,
  User,
  Minimize2,
  Wrench,
  DollarSign,
  MapPin,
  Clock,
  CheckCircle,
  Volume2,
  AlertTriangle,
  FileText,
} from "lucide-react";

interface Message {
  id: number;
  sender: "user" | "ai";
  text: string;
  time: string;
  options?: string[];
  properties?: typeof mockProperties;
  calendar?: boolean;
  callStarted?: boolean;
  workOrders?: typeof mockWorkOrders;
}

// Mock properties data for property management
const mockProperties = [
  {
    id: 1,
    title: "Riverside Office Complex",
    address: "123 Commerce Drive",
    type: "Commercial",
    units: 24,
    occupancy: 92,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80",
    tag: "High Occupancy",
  },
  {
    id: 2,
    title: "Harbor View Apartments",
    address: "456 Marina Boulevard",
    type: "Residential",
    units: 48,
    occupancy: 96,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400&q=80",
    tag: "Premium",
  },
  {
    id: 3,
    title: "Industrial Distribution Center",
    address: "789 Logistics Way",
    type: "Warehouse",
    units: 8,
    occupancy: 100,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
    tag: "Full",
  },
];

// Mock work orders data
const mockWorkOrders = [
  {
    id: "WO-1234",
    title: "HVAC Repair - Unit 12B",
    property: "Harbor View Apartments",
    priority: "High",
    status: "In Progress",
    assignedTo: "ABC Mechanical",
  },
  {
    id: "WO-1235",
    title: "Parking Lot Lighting",
    property: "Riverside Office Complex",
    priority: "Medium",
    status: "Scheduled",
    assignedTo: "City Electric Co.",
  },
  {
    id: "WO-1236",
    title: "Loading Dock Door",
    property: "Industrial Distribution Center",
    priority: "High",
    status: "Pending Approval",
    assignedTo: "Unassigned",
  },
];

// Mock available times for maintenance scheduling
const mockTimes = [
  { date: "Tomorrow", slots: ["8:00 AM", "11:00 AM", "2:00 PM"] },
  { date: "Wednesday", slots: ["9:00 AM", "1:00 PM", "4:00 PM"] },
  { date: "Thursday", slots: ["8:00 AM", "10:00 AM", "3:00 PM"] },
];

const initialMessages: Message[] = [
  {
    id: 1,
    sender: "ai",
    text: "Hi! I'm AIVA, your AI property management assistant. I'm here 24/7 to help with maintenance requests, tenant inquiries, and property operations. How can I assist you today?",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    options: [
      "Report a maintenance issue",
      "Check work order status",
      "Schedule vendor appointment",
      "View property overview",
    ],
  },
];

const aiResponses: { [key: string]: { text: string; options?: string[]; properties?: typeof mockProperties; calendar?: boolean; workOrders?: typeof mockWorkOrders } } = {
  "report a maintenance issue": {
    text: "I'll help you report a maintenance issue right away. What type of issue are you experiencing?",
    options: ["Plumbing issue", "Electrical problem", "HVAC not working", "Structural/Safety concern"],
  },
  "check work order status": {
    text: "Here are your current active work orders. Click on any to get more details or updates:",
    workOrders: mockWorkOrders,
  },
  "schedule vendor appointment": {
    text: "I can help schedule a vendor appointment. Here are available time slots for this week:",
    calendar: true,
  },
  "view property overview": {
    text: "Here's an overview of your managed properties. Each shows current occupancy and status:",
    properties: mockProperties,
  },
  "plumbing issue": {
    text: "I understand you're having a plumbing issue. Is this an emergency (active flooding, no water) or a routine repair (dripping faucet, slow drain)?",
    options: ["Emergency - Need immediate help", "Routine repair", "Schedule inspection"],
  },
  "electrical problem": {
    text: "Electrical issues can be serious. Is this a safety concern (sparking, burning smell) or a general issue (outlet not working, light fixture)?",
    options: ["Safety concern - Urgent", "General electrical issue", "Schedule inspection"],
  },
  "hvac not working": {
    text: "I'm sorry your HVAC isn't working properly. What's the issue you're experiencing?",
    options: ["No heating", "No cooling", "Strange noises", "Thermostat issues"],
  },
  "structural/safety concern": {
    text: "Safety is our top priority. I'm escalating this to our emergency response team immediately. Can you describe the concern?",
    options: ["Ceiling/Roof damage", "Foundation issue", "Fire/Smoke", "Other urgent issue"],
  },
  "emergency - need immediate help": {
    text: "I've flagged this as an EMERGENCY. Our on-call maintenance team has been notified and will contact you within 15 minutes. In the meantime, if there's active flooding, please locate your unit's water shutoff valve. Is there anything else you need?",
    options: ["I need help finding shutoff", "Contact me by phone", "I'll wait for the call"],
  },
  "routine repair": {
    text: "I've created a routine maintenance request. Would you like to schedule a specific time for the repair?",
    calendar: true,
  },
  "show properties": {
    text: "Here are your managed properties with current occupancy rates and status:",
    properties: mockProperties,
  },
  "show work orders": {
    text: "Here are your current work orders. I can help you update, reassign, or close any of these:",
    workOrders: mockWorkOrders,
  },
  default: {
    text: "I can help you with maintenance requests, work orders, vendor scheduling, property oversight, and tenant inquiries. What would you like assistance with?",
    options: ["Report maintenance issue", "Check work orders", "Schedule vendor", "Property overview"],
  },
};

export default function AIVAChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Retell state
  const [isCallActive, setIsCallActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [retellClient, setRetellClient] = useState<RetellWebClient | null>(null);

  // Initialize Retell SDK
  useEffect(() => {
    const client = new RetellWebClient();

    client.on("call_started", () => {
      setIsCallActive(true);
      setIsConnecting(false);
    });

    client.on("call_ended", () => {
      setIsCallActive(false);
      setIsConnecting(false);
    });

    client.on("error", () => {
      setIsCallActive(false);
      setIsConnecting(false);
    });

    setRetellClient(client);

    return () => {
      client.stopCall();
    };
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const startCall = async () => {
    if (!retellClient) {
      const errorMessage: Message = {
        id: messages.length + 1,
        sender: "ai",
        text: "I'm sorry, the voice call system isn't ready yet. Please try again in a moment or use the chat instead!",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
      return;
    }

    setIsConnecting(true);

    try {
      const response = await fetch("/api/retell/web-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || "Failed to start call");
      }

      await retellClient.startCall({
        accessToken: data.data.access_token,
      });

      const callMessage: Message = {
        id: messages.length + 1,
        sender: "ai",
        text: "Connected! I'm now listening. Tell me about your property management needs and I'll help right away.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        callStarted: true,
      };
      setMessages((prev) => [...prev, callMessage]);
    } catch (err) {
      console.error("Error starting call:", err);
      setIsConnecting(false);

      const errorMessage: Message = {
        id: messages.length + 1,
        sender: "ai",
        text: "I couldn't start the voice call right now. Would you like to continue chatting instead?",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        options: ["Yes, let's chat", "Try call again"],
      };
      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  const endCall = () => {
    if (retellClient) {
      retellClient.stopCall();
    }
    setIsCallActive(false);

    const endMessage: Message = {
      id: messages.length + 1,
      sender: "ai",
      text: "Call ended. Thanks for speaking with me! Is there anything else I can help you with?",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      options: ["Report maintenance", "View work orders", "Property overview"],
    };
    setMessages((prev) => [...prev, endMessage]);
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);

    const lowerText = text.toLowerCase();

    // Check for special UI triggers first
    let specialResponse: { text: string; options?: string[]; properties?: typeof mockProperties; calendar?: boolean; workOrders?: typeof mockWorkOrders } | null = null;

    // Show properties for property-related queries
    if (lowerText.includes("show") && (lowerText.includes("propert") || lowerText.includes("building") || lowerText.includes("unit"))) {
      specialResponse = { text: "Here are your managed properties with current status:", properties: mockProperties };
    }
    // Show work orders for work order queries
    else if (lowerText.includes("work order") || lowerText.includes("maintenance") && lowerText.includes("status")) {
      specialResponse = { text: "Here are your current work orders:", workOrders: mockWorkOrders };
    }
    // Show calendar for scheduling queries
    else if (lowerText.includes("schedule") || lowerText.includes("appointment") || lowerText.includes("book")) {
      specialResponse = { text: "Here are available time slots. Pick one that works for you:", calendar: true };
    }

    if (specialResponse) {
      const aiMessage: Message = {
        id: messages.length + 2,
        sender: "ai",
        text: specialResponse.text,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        options: specialResponse.options,
        properties: specialResponse.properties,
        calendar: specialResponse.calendar,
        workOrders: specialResponse.workOrders,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, aiMessage]);
      return;
    }

    // Try Retell AI for dynamic responses
    try {
      const response = await fetch("/api/retell/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          conversationHistory: messages.slice(-10).map(m => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await response.json();

      if (data.success && data.data?.response) {
        const aiMessage: Message = {
          id: messages.length + 2,
          sender: "ai",
          text: data.data.response,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setIsTyping(false);
        setMessages((prev) => [...prev, aiMessage]);
        return;
      }
    } catch (error) {
      console.error("Retell chat error:", error);
    }

    // Fallback to rule-based responses if Retell fails
    let response = aiResponses.default;
    for (const key of Object.keys(aiResponses)) {
      if (lowerText.includes(key)) {
        response = aiResponses[key];
        break;
      }
    }

    const aiMessage: Message = {
      id: messages.length + 2,
      sender: "ai",
      text: response.text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      options: response.options,
      properties: response.properties,
      calendar: response.calendar,
      workOrders: response.workOrders,
    };

    setIsTyping(false);
    setMessages((prev) => [...prev, aiMessage]);
  };

  const handleOptionClick = (option: string) => {
    handleSendMessage(option);
  };

  const handleTimeSelect = (date: string, time: string) => {
    const userMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: `${date} at ${time}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const confirmMessage: Message = {
        id: messages.length + 2,
        sender: "ai",
        text: `Perfect! I've scheduled the appointment for ${date} at ${time}. You'll receive a confirmation email shortly with all the details. Is there anything else I can help you with?`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        options: ["View work orders", "Report another issue", "That's all, thanks!"],
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, confirmMessage]);
    }, 1500);
  };

  const handlePropertyClick = (property: typeof mockProperties[0]) => {
    const userMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: `Tell me more about ${property.title}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const detailMessage: Message = {
        id: messages.length + 2,
        sender: "ai",
        text: `${property.title} at ${property.address} is a ${property.type.toLowerCase()} property with ${property.units} units. Current occupancy is ${property.occupancy}%. Would you like to see the maintenance history, pending work orders, or financial summary?`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        options: ["Maintenance history", "Open work orders", "Financial summary"],
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, detailMessage]);
    }, 1500);
  };

  const handleWorkOrderClick = (workOrder: typeof mockWorkOrders[0]) => {
    const userMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: `Details for ${workOrder.id}`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const detailMessage: Message = {
        id: messages.length + 2,
        sender: "ai",
        text: `Work Order ${workOrder.id}: "${workOrder.title}" at ${workOrder.property}. Priority: ${workOrder.priority}. Status: ${workOrder.status}. Assigned to: ${workOrder.assignedTo}. What would you like to do?`,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        options: ["Update status", "Reassign vendor", "Add notes", "Close work order"],
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, detailMessage]);
    }, 1500);
  };

  const handleQuickAction = (action: string) => {
    if (action === "call") {
      if (isCallActive) {
        endCall();
      } else {
        startCall();
      }
    } else if (action === "maintenance") {
      handleSendMessage("Report a maintenance issue");
    } else if (action === "properties") {
      handleSendMessage("View property overview");
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setIsMinimized(false);
        }}
        className={`fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all transform hover:scale-110 ${
          isOpen
            ? "bg-gray-800 rotate-0"
            : "bg-gradient-to-br from-forest-500 to-forest-700"
        }`}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <MessageSquare className="w-7 h-7 text-white" />
        )}
        {/* Pulse effect */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-forest-400 animate-ping opacity-25" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && !isMinimized && (
        <div className="fixed bottom-28 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col" style={{ height: "600px" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-forest-600 to-forest-700 p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-gold-400" />
              </div>
              <div>
                <h4 className="font-semibold text-white">AIVA</h4>
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
                  <span className="text-xs text-white/80">Online 24/7</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsMinimized(true)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <Minimize2 className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2 p-3 bg-gray-50 border-b">
            <button
              onClick={() => handleQuickAction("call")}
              disabled={isConnecting}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm transition-colors border ${
                isCallActive
                  ? "bg-red-100 text-red-600 border-red-200 hover:bg-red-200"
                  : isConnecting
                  ? "bg-yellow-100 text-yellow-600 border-yellow-200"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-forest-50 hover:text-forest-600"
              }`}
            >
              {isCallActive ? (
                <>
                  <PhoneOff className="w-4 h-4" />
                  <span>End Call</span>
                </>
              ) : isConnecting ? (
                <>
                  <div className="w-4 h-4 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin" />
                  <span>Connecting...</span>
                </>
              ) : (
                <>
                  <Phone className="w-4 h-4" />
                  <span>Call</span>
                </>
              )}
            </button>
            <button
              onClick={() => handleQuickAction("maintenance")}
              className="flex items-center space-x-1 px-3 py-1.5 bg-white rounded-full text-sm text-gray-600 hover:bg-forest-50 hover:text-forest-600 transition-colors border border-gray-200"
            >
              <Wrench className="w-4 h-4" />
              <span>Maintenance</span>
            </button>
            <button
              onClick={() => handleQuickAction("properties")}
              className="flex items-center space-x-1 px-3 py-1.5 bg-white rounded-full text-sm text-gray-600 hover:bg-forest-50 hover:text-forest-600 transition-colors border border-gray-200"
            >
              <Building2 className="w-4 h-4" />
              <span>Properties</span>
            </button>
          </div>

          {/* Active Call Indicator */}
          {isCallActive && (
            <div className="bg-forest-50 border-b border-forest-100 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Volume2 className="w-5 h-5 text-forest-600 animate-pulse" />
                <span className="text-sm font-medium text-forest-700">Voice call active - AIVA is listening</span>
              </div>
              <button
                onClick={endCall}
                className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <PhoneOff className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div key={message.id}>
                <div
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {message.sender === "ai" && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center mr-2 flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] ${
                      message.sender === "user"
                        ? "bg-gradient-to-r from-forest-600 to-forest-700 text-white rounded-2xl rounded-tr-sm"
                        : "bg-white text-gray-800 rounded-2xl rounded-tl-sm shadow-sm border border-gray-100"
                    } px-4 py-3`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <span
                      className={`text-xs mt-1 block ${
                        message.sender === "user" ? "text-white/60" : "text-gray-400"
                      }`}
                    >
                      {message.time}
                    </span>
                  </div>
                  {message.sender === "user" && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center ml-2 flex-shrink-0">
                      <User className="w-4 h-4 text-gray-600" />
                    </div>
                  )}
                </div>

                {/* Property Cards */}
                {message.sender === "ai" && message.properties && (
                  <div className="mt-3 ml-10 space-y-3">
                    {message.properties.map((property) => (
                      <div
                        key={property.id}
                        onClick={() => handlePropertyClick(property)}
                        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
                      >
                        <div className="flex">
                          <div className="w-24 h-24 flex-shrink-0">
                            <img
                              src={property.image}
                              alt={property.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 p-3">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold text-gray-900 text-sm leading-tight">{property.title}</h4>
                                <div className="flex items-center text-gray-500 text-xs mt-0.5">
                                  <MapPin className="w-3 h-3 mr-0.5" />
                                  {property.address}
                                </div>
                              </div>
                              <span className="text-xs bg-forest-100 text-forest-700 px-2 py-0.5 rounded-full font-medium">
                                {property.tag}
                              </span>
                            </div>
                            <p className="text-forest-600 font-bold text-sm mt-1">{property.occupancy}% Occupied</p>
                            <div className="flex items-center space-x-3 mt-1 text-gray-500 text-xs">
                              <span className="flex items-center">
                                <Building2 className="w-3 h-3 mr-0.5" />
                                {property.units} units
                              </span>
                              <span className="flex items-center">
                                <FileText className="w-3 h-3 mr-0.5" />
                                {property.type}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Work Order Cards */}
                {message.sender === "ai" && message.workOrders && (
                  <div className="mt-3 ml-10 space-y-2">
                    {message.workOrders.map((workOrder) => (
                      <div
                        key={workOrder.id}
                        onClick={() => handleWorkOrderClick(workOrder)}
                        className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-mono text-gray-500">{workOrder.id}</span>
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                workOrder.priority === "High"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-gold-100 text-gold-700"
                              }`}>
                                {workOrder.priority}
                              </span>
                            </div>
                            <h4 className="font-semibold text-gray-900 text-sm mt-1">{workOrder.title}</h4>
                            <p className="text-xs text-gray-500 mt-0.5">{workOrder.property}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded font-medium ${
                            workOrder.status === "In Progress"
                              ? "bg-blue-100 text-blue-700"
                              : workOrder.status === "Scheduled"
                              ? "bg-forest-100 text-forest-700"
                              : "bg-gray-100 text-gray-700"
                          }`}>
                            {workOrder.status}
                          </span>
                        </div>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <Wrench className="w-3 h-3 mr-1" />
                          {workOrder.assignedTo}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Calendar/Scheduling */}
                {message.sender === "ai" && message.calendar && (
                  <div className="mt-3 ml-10 bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <div className="flex items-center space-x-2 mb-3">
                      <Calendar className="w-5 h-5 text-forest-600" />
                      <span className="font-semibold text-gray-900">Available Times</span>
                    </div>
                    <div className="space-y-3">
                      {mockTimes.map((day) => (
                        <div key={day.date}>
                          <p className="text-xs font-medium text-gray-500 mb-1.5 flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {day.date}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {day.slots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => handleTimeSelect(day.date, slot)}
                                className="px-3 py-1.5 bg-forest-50 text-forest-700 text-sm rounded-lg hover:bg-forest-100 transition-colors font-medium"
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Call Started Indicator */}
                {message.sender === "ai" && message.callStarted && (
                  <div className="mt-2 ml-10 flex items-center space-x-2 text-forest-600 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>Voice call connected</span>
                  </div>
                )}

                {/* Quick Reply Options */}
                {message.sender === "ai" && message.options && !message.properties && !message.calendar && !message.workOrders && (
                  <div className="flex flex-wrap gap-2 mt-3 ml-10">
                    {message.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleOptionClick(option)}
                        className="px-3 py-1.5 bg-white border border-forest-200 text-forest-600 text-sm rounded-full hover:bg-forest-50 transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center mr-2">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white rounded-2xl rounded-tl-sm shadow-sm border border-gray-100 px-4 py-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
              <button
                onClick={() => handleSendMessage(inputValue)}
                className="p-3 bg-gradient-to-r from-forest-600 to-forest-700 text-white rounded-xl hover:shadow-lg transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">
              Powered by AIVA • Available 24/7
            </p>
          </div>
        </div>
      )}

      {/* Minimized Chat */}
      {isOpen && isMinimized && (
        <div
          onClick={() => setIsMinimized(false)}
          className="fixed bottom-28 right-6 z-50 bg-white rounded-2xl shadow-xl p-4 cursor-pointer hover:shadow-2xl transition-all border border-gray-100"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-forest-500 to-forest-700 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900">AIVA</h4>
              <p className="text-xs text-gray-500">Click to expand chat</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
