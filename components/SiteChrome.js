"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import AdmissionPopup from "./AdmissionPopup";
import AnnouncementBar from "./AnnouncementBar";

export default function SiteChrome({ children }) {
  const path = usePathname();
  const app = path.startsWith("/student") || path.startsWith("/admin");
  return (
    <>
      {!app && <AnnouncementBar />}
      {!app && <Navbar />}
      {children}
      {!app && <Footer />}
      {!app && <WhatsAppButton />}
      {path === "/" && <AdmissionPopup />}
    </>
  );
}
