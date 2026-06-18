// src/context/AppContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// --- TOAST TYPES ---
export type ToastType = "success" | "error" | "info";

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

// --- AUTH TYPES ---
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  fullName: string;
  description?: string;
  experience?: string;
  age: number;
  role: "user" | "admin";
  package: "none" | "basic" | "standard" | "premium";
  packageStatus: "active" | "seized";
}

interface AppContextType {
  // Toast
  toasts: ToastMessage[];
  showToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;

  // Auth
  user: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (userData: any) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // --- TOAST LOGIC ---
  const showToast = (message: string, type: ToastType = "info") => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto-remove after 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // --- AUTH LOGIC ---
  const refreshUser = async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error("Error checking auth status:", error);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        showToast(data.message || "Logged in successfully!", "success");
        
        // Redirect based on role
        if (data.user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/");
        }
        return { success: true };
      } else {
        showToast(data.error || "Login failed.", "error");
        return { success: false, error: data.error };
      }
    } catch (err: any) {
      showToast("Network error occurred.", "error");
      return { success: false, error: "Network error" };
    }
  };

  const signup = async (userData: any) => {
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        showToast(data.message || "Registered successfully!", "success");
        
        // Redirect based on role
        if (data.user.role === "admin") {
          router.push("/admin/dashboard");
        } else {
          router.push("/");
        }
        return { success: true };
      } else {
        showToast(data.error || "Registration failed.", "error");
        return { success: false, error: data.error };
      }
    } catch (err: any) {
      showToast("Network error occurred.", "error");
      return { success: false, error: "Network error" };
    }
  };

  const logout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" });
      if (res.ok) {
        setUser(null);
        showToast("Logged out successfully.", "success");
        router.push("/");
      } else {
        showToast("Failed to logout.", "error");
      }
    } catch (error) {
      showToast("Network error during logout.", "error");
    }
  };

  return (
    <AppContext.Provider
      value={{
        toasts,
        showToast,
        removeToast,
        user,
        loading,
        login,
        signup,
        logout,
        refreshUser,
      }}
    >
      {children}

      {/* --- RENDER TOAST NOTIFICATIONS --- */}
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto p-4 rounded-2xl shadow-xl flex items-center justify-between border backdrop-blur-md transition-all duration-300 transform translate-y-0 animate-slide-in ${
              t.type === "success"
                ? "bg-green-500/10 border-green-500/30 text-green-800"
                : t.type === "error"
                ? "bg-red-500/10 border-red-500/30 text-red-800"
                : "bg-blue-500/10 border-blue-500/30 text-blue-800"
            }`}
          >
            <div className="flex items-center gap-3">
              {t.type === "success" && (
                <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
              )}
              {t.type === "error" && (
                <svg className="w-5 h-5 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              )}
              {t.type === "info" && (
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              )}
              <span className="text-sm font-semibold">{t.message}</span>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-gray-400 hover:text-gray-600 transition-colors ml-4 focus:outline-none"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AppProvider");
  }
  const { user, loading, login, signup, logout, refreshUser } = context;
  return { user, loading, login, signup, logout, refreshUser };
}

export function useToast() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useToast must be used within an AppProvider");
  }
  const { showToast } = context;
  return { showToast };
}
