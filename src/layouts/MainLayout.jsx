import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

// Scroll ke anchor (#produk, dll) atau ke atas saat pindah halaman
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function MainLayout() {
  return (
    <main className="min-h-screen overflow-hidden bg-[var(--bg)] text-white">
      <ScrollManager />
      <Navbar />
      <Outlet />
      <Footer />
    </main>
  );
}
