import "./global.css";

import { StrictMode } from "react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider, ProtectedRoute } from "@/contexts/StaticAuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import AllTenders from "./pages/AllTenders";
import CompanyRegistration from "./pages/CompanyRegistration";
import CompanyLogin from "./pages/CompanyLogin";
import CompanyDashboard from "./pages/CompanyDashboard";
import AdminLogin from "./pages/AdminLogin";
import SuperUserLogin from "./pages/SuperUserLogin";
import AdminDashboard from "./pages/AdminDashboard";
import SuperUserDashboard from "./pages/SuperUserDashboard";
import NOCManagement from "./pages/NOCManagement";
import PaymentWorkflow from "./pages/PaymentWorkflow";

const queryClient = new QueryClient();

const App = () => (
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/tenders" element={<AllTenders />} />
                <Route path="/register" element={<CompanyRegistration />} />
                <Route path="/login" element={<CompanyLogin />} />
                <Route
                  path="/company/dashboard"
                  element={
                    <ProtectedRoute requiredRole="company">
                      <CompanyDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute requiredRole="admin">
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/superuser/login" element={<SuperUserLogin />} />
                <Route
                  path="/superuser/dashboard"
                  element={
                    <ProtectedRoute requiredRole="superuser">
                      <SuperUserDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/noc-management"
                  element={
                    <ProtectedRoute requiredRole="superuser">
                      <NOCManagement />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/payment-workflow"
                  element={
                    <ProtectedRoute requiredRole="superuser">
                      <PaymentWorkflow />
                    </ProtectedRoute>
                  }
                />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  </StrictMode>
);

// Prevent multiple root creation in development
const rootElement = document.getElementById("root")!;

// Check if we're in a hot-reload scenario
let root: ReturnType<typeof createRoot>;

if (import.meta.hot) {
  // In development with HMR, store root in global scope
  if (!(window as any).__reactRoot) {
    root = createRoot(rootElement);
    (window as any).__reactRoot = root;
  } else {
    root = (window as any).__reactRoot;
  }
} else {
  // In production, create root normally
  root = createRoot(rootElement);
}

root.render(<App />);
