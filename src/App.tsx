import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ProductsPage from "./pages/ProductsPage";
import TrainingPage from "./pages/TrainingPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import AdminPage from "./pages/AdminPage";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <main className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
          <Toaster position="top-center" richColors />
          
          {/* Footer Branding */}
          <footer className="py-12 bg-zinc-950 text-white text-center border-t border-zinc-900">
            <div className="max-w-7xl mx-auto px-4">
              <p className="text-zinc-500 mb-2 font-medium tracking-widest uppercase text-xs">Engineering the Smart Future</p>
              <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">Addis Tech Group</p>
            </div>
          </footer>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;