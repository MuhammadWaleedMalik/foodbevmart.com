// src/app/admin/dashboard/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FaUsers,
  FaCreditCard,
  FaCog,
  FaTrash,
  FaBan,
  FaCheckCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBuilding,
  FaSpinner,
  FaDollarSign,
  FaChartLine,
} from "react-icons/fa";
import { useAuth, useToast } from "@/context/AppContext";

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();

  // State Management
  const [activeTab, setActiveTab] = useState<"users" | "purchases" | "config">("users");
  const [users, setUsers] = useState<any[]>([]);
  const [purchases, setPurchases] = useState<any[]>([]);
  const [siteConfig, setSiteConfig] = useState({
    contactEmail: "",
    contactPhone: "",
    contactAddress: "",
    companyName: "",
  });

  // Action / loading state
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSavingConfig, setIsSavingConfig] = useState(false);

  // Security guard
  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== "admin") {
        showToast("Access denied. Admin authorization required.", "error");
        router.push("/");
      }
    }
  }, [user, loading, router, showToast]);

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {
    setIsLoadingData(true);
    try {
      // 1. Fetch Users
      const usersRes = await fetch("/api/admin/users");
      const usersData = await usersRes.json();
      if (usersRes.ok) setUsers(usersData.users || []);

      // 2. Fetch Purchases
      const purchasesRes = await fetch("/api/purchase");
      const purchasesData = await purchasesRes.json();
      if (purchasesRes.ok) setPurchases(purchasesData.purchases || []);

      // 3. Fetch Site Config
      const configRes = await fetch("/api/admin/config");
      const configData = await configRes.json();
      if (configRes.ok && configData.config) {
        setSiteConfig({
          contactEmail: configData.config.contactEmail || "",
          contactPhone: configData.config.contactPhone || "",
          contactAddress: configData.config.contactAddress || "",
          companyName: configData.config.companyName || "",
        });
      }
    } catch (err) {
      showToast("Error loading dashboard data.", "error");
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    if (user && user.role === "admin") {
      fetchDashboardData();
    }
  }, [user]);

  // --- ACTIONS ---

  // Delete User
  const handleDeleteUser = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete user "${name}"?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/users?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        showToast(data.message || "User deleted successfully", "success");
        setUsers((prev) => prev.filter((u) => u._id !== id));
      } else {
        showToast(data.error || "Failed to delete user.", "error");
      }
    } catch (error) {
      showToast("Network error during user deletion.", "error");
    }
  };

  // Seize / Unseize Package
  const handleToggleSeizePackage = async (userId: string, currentStatus: string) => {
    const nextStatus = currentStatus === "active" ? "seized" : "active";
    const confirmMsg =
      nextStatus === "seized"
        ? "Are you sure you want to temporarily seize (suspend) this user's package?"
        : "Reactivate this user's package?";

    if (!window.confirm(confirmMsg)) return;

    try {
      const res = await fetch("/api/admin/users/seize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, status: nextStatus }),
      });
      const data = await res.json();

      if (res.ok) {
        showToast(data.message, "success");
        setUsers((prev) =>
          prev.map((u) => (u._id === userId ? { ...u, packageStatus: nextStatus } : u))
        );
      } else {
        showToast(data.error || "Failed to update package status.", "error");
      }
    } catch (err) {
      showToast("Network error toggling package state.", "error");
    }
  };

  // Save Website Config
  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);

    try {
      const res = await fetch("/api/admin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(siteConfig),
      });
      const data = await res.json();

      if (res.ok) {
        showToast(data.message || "Site configuration saved!", "success");
      } else {
        showToast(data.error || "Failed to update config.", "error");
      }
    } catch (error) {
      showToast("Network error saving configuration.", "error");
    } finally {
      setIsSavingConfig(false);
    }
  };

  // Stats Calculations
  const stats = {
    totalUsers: users.length,
    activeSubscribers: users.filter((u) => u.package !== "none" && u.packageStatus === "active").length,
    seizedSubscriptions: users.filter((u) => u.packageStatus === "seized").length,
    totalRevenue: purchases.reduce((sum, p) => sum + p.amount, 0),
  };

  if (loading || (user && user.role !== "admin")) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-[#0166FF] mx-auto mb-4" />
          <p className="text-gray-500 font-semibold">Authorizing administrator session...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Title Header Banner */}
      <div className="bg-[#060A5D] text-white py-12 shadow-md">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Admin Dashboard</h1>
            <p className="text-blue-200 text-sm mt-1">
              Configure site settings, analyze transactions, and manage user package privileges.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("users")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "users" ? "bg-[#0166FF] text-white shadow-lg" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <FaUsers /> Users Management
            </button>
            <button
              onClick={() => setActiveTab("purchases")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "purchases" ? "bg-[#0166FF] text-white shadow-lg" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <FaCreditCard /> Purchases Log
            </button>
            <button
              onClick={() => setActiveTab("config")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                activeTab === "config" ? "bg-[#0166FF] text-white shadow-lg" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <FaCog /> Site Settings
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-10 space-y-8">
        {/* --- STATS CARD ROW --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-[#E3F0FF] rounded-xl text-[#0166FF]">
              <FaUsers className="text-2xl" />
            </div>
            <div>
              <span className="text-xs text-gray-400 block font-semibold">TOTAL USERS</span>
              <span className="text-2xl font-black text-[#060A5D]">{stats.totalUsers}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-green-50 rounded-xl text-green-600">
              <FaChartLine className="text-2xl" />
            </div>
            <div>
              <span className="text-xs text-gray-400 block font-semibold">ACTIVE PLANS</span>
              <span className="text-2xl font-black text-green-600">{stats.activeSubscribers}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-xl text-red-600">
              <FaBan className="text-2xl" />
            </div>
            <div>
              <span className="text-xs text-gray-400 block font-semibold">SEIZED PLANS</span>
              <span className="text-2xl font-black text-red-600">{stats.seizedSubscriptions}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-yellow-50 rounded-xl text-yellow-600">
              <FaDollarSign className="text-2xl" />
            </div>
            <div>
              <span className="text-xs text-gray-400 block font-semibold">MOCK REVENUE</span>
              <span className="text-2xl font-black text-yellow-600">€{stats.totalRevenue}.00</span>
            </div>
          </div>
        </div>

        {/* --- MAIN TAB CONTENT --- */}

        {isLoadingData ? (
          <div className="bg-white p-20 rounded-3xl text-center shadow-sm border border-gray-100">
            <FaSpinner className="animate-spin text-4xl text-[#0166FF] mx-auto mb-4" />
            <p className="text-gray-500 font-medium">Fetching details from database...</p>
          </div>
        ) : (
          <>
            {/* TABS 1: USERS LIST */}
            {activeTab === "users" && (
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animate-slide-in">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-[#060A5D]">User Account Privileges</h2>
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-500 rounded-full">
                    {users.length} accounts found
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/70 border-b border-gray-100 text-xs text-gray-400 font-bold uppercase">
                        <th className="p-4 pl-6">Profile</th>
                        <th className="p-4">Contact / Bio</th>
                        <th className="p-4">Package</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 pr-6 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                      {users.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-10 text-center text-gray-400">
                            No registered users in the database yet.
                          </td>
                        </tr>
                      ) : (
                        users.map((u) => (
                          <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="p-4 pl-6">
                              <div className="font-bold text-gray-900 capitalize">{u.fullName}</div>
                              <div className="text-xs text-gray-400 font-mono">@{u.name}</div>
                              <div className="text-xs text-gray-500 mt-1">
                                Age: <span className="font-semibold text-gray-700">{u.age}</span> | Role:{" "}
                                <span className="font-bold text-[#0166FF] capitalize">{u.role}</span>
                              </div>
                            </td>
                            <td className="p-4 max-w-xs">
                              <div className="text-xs font-semibold font-mono text-gray-600">{u.email}</div>
                              {u.experience && (
                                <div className="text-xs text-gray-500 mt-1 truncate">
                                  <strong>Exp:</strong> {u.experience}
                                </div>
                              )}
                              {u.description && (
                                <div className="text-xs text-gray-400 mt-0.5 truncate">
                                  <strong>Bio:</strong> {u.description}
                                </div>
                              )}
                            </td>
                            <td className="p-4">
                              {u.package === "none" ? (
                                <span className="px-2.5 py-0.5 text-xs font-bold bg-gray-100 text-gray-400 rounded-full uppercase">
                                  None
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-[#0166FF] rounded-full uppercase">
                                  {u.package}
                                </span>
                              )}
                            </td>
                            <td className="p-4">
                              {u.package === "none" ? (
                                <span className="text-xs text-gray-400">-</span>
                              ) : u.packageStatus === "seized" ? (
                                <span className="px-2.5 py-0.5 text-xs font-bold bg-red-100 text-red-700 rounded-full capitalize">
                                  Seized
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 text-xs font-bold bg-green-100 text-green-700 rounded-full capitalize">
                                  Active
                                </span>
                              )}
                            </td>
                            <td className="p-4 pr-6">
                              <div className="flex justify-center items-center gap-2">
                                {u.package !== "none" && (
                                  <button
                                    onClick={() => handleToggleSeizePackage(u._id, u.packageStatus)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                                      u.packageStatus === "seized"
                                        ? "bg-green-500/10 hover:bg-green-500 text-green-700 hover:text-white"
                                        : "bg-red-500/10 hover:bg-red-500 text-red-700 hover:text-white"
                                    }`}
                                    title={u.packageStatus === "seized" ? "Reactivate Package" : "Seize Package"}
                                  >
                                    {u.packageStatus === "seized" ? (
                                      <>
                                        <FaCheckCircle /> Reactivate
                                      </>
                                    ) : (
                                      <>
                                        <FaBan /> Seize Plan
                                      </>
                                    )}
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDeleteUser(u._id, u.fullName)}
                                  disabled={u._id === user?.id}
                                  className="p-2 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded-lg text-xs transition-colors disabled:opacity-30 disabled:hover:bg-red-50 disabled:hover:text-red-600 cursor-pointer"
                                  title="Delete User Account"
                                >
                                  <FaTrash />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TABS 2: PURCHASES LOG */}
            {activeTab === "purchases" && (
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animate-slide-in">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h2 className="text-xl font-bold text-[#060A5D]">Card Transaction Receipts</h2>
                  <span className="text-xs font-semibold px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full">
                    Staging test logs only
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/70 border-b border-gray-100 text-xs text-gray-400 font-bold uppercase">
                        <th className="p-4 pl-6">Subscriber</th>
                        <th className="p-4">Package Plan</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Mock Card Details</th>
                        <th className="p-4 pr-6">Transaction Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                      {purchases.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-10 text-center text-gray-400">
                            No billing purchases logged yet.
                          </td>
                        </tr>
                      ) : (
                        purchases.map((p) => (
                          <tr key={p._id} className="hover:bg-gray-50/55 transition-colors">
                            <td className="p-4 pl-6">
                              {p.userId ? (
                                <>
                                  <div className="font-bold text-gray-900 capitalize">{p.userId.fullName}</div>
                                  <div className="text-xs text-gray-400 font-mono">{p.userId.email}</div>
                                </>
                              ) : (
                                <span className="text-red-500 font-semibold italic">Deleted User Account</span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className="px-2.5 py-0.5 text-xs font-extrabold bg-[#E3F0FF] text-[#0166FF] rounded-full uppercase">
                                {p.packageName}
                              </span>
                            </td>
                            <td className="p-4 font-extrabold text-[#060A5D]">
                              €{p.amount}.00
                            </td>
                            <td className="p-4">
                              <div className="text-xs font-mono font-bold text-gray-600">{p.cardNumber}</div>
                              <div className="text-[10px] text-gray-400 mt-0.5">
                                Holder: <span className="uppercase font-semibold">{p.cardName}</span> | Exp: {p.cardExpiry}
                              </div>
                            </td>
                            <td className="p-4 pr-6 text-xs text-gray-500 font-semibold">
                              {new Date(p.createdAt).toLocaleString()}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TABS 3: SITE CONTACT CONFIGURATION */}
            {activeTab === "config" && (
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden max-w-2xl mx-auto animate-slide-in">
                <div className="p-6 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-[#060A5D]">Website Contact Information</h2>
                  <p className="text-gray-400 text-xs mt-1">
                    Store and update global business contact details displayed dynamically throughout the website.
                  </p>
                </div>
                <form onSubmit={handleSaveConfig} className="p-8 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company Legal Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <FaBuilding />
                      </div>
                      <input
                        type="text"
                        required
                        value={siteConfig.companyName}
                        onChange={(e) => setSiteConfig((p) => ({ ...p, companyName: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                        placeholder="Foodbevmart Inc."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Contact Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <FaEnvelope />
                      </div>
                      <input
                        type="email"
                        required
                        value={siteConfig.contactEmail}
                        onChange={(e) => setSiteConfig((p) => ({ ...p, contactEmail: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                        placeholder="contact@foodbevmart.invalid"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Business Telephone</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                        <FaPhone />
                      </div>
                      <input
                        type="text"
                        required
                        value={siteConfig.contactPhone}
                        onChange={(e) => setSiteConfig((p) => ({ ...p, contactPhone: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                        placeholder="+1 (555) 019-2834"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Office Address</label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 text-gray-400">
                        <FaMapMarkerAlt />
                      </div>
                      <textarea
                        required
                        rows={3}
                        value={siteConfig.contactAddress}
                        onChange={(e) => setSiteConfig((p) => ({ ...p, contactAddress: e.target.value }))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0166FF]/20 focus:border-[#0166FF] outline-none transition-all text-gray-900"
                        placeholder="100 Sourcing Way, New York, NY 10001"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSavingConfig}
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0166FF] text-white rounded-xl font-bold shadow-lg shadow-[#0166FF]/30 hover:bg-[#0052cc] hover:-translate-y-0.5 disabled:hover:translate-y-0 disabled:bg-gray-400 disabled:shadow-none transition-all duration-200 cursor-pointer"
                  >
                    {isSavingConfig ? (
                      <>
                        <FaSpinner className="animate-spin text-lg" />
                        Saving Configuration...
                      </>
                    ) : (
                      "Save Global Configuration"
                    )}
                  </button>
                </form>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
