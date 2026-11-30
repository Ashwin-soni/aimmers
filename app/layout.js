import "./globals.css";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import DemoProvider from "@/components/dashboard/DemoProvider";
import SiteChrome from "@/components/SiteChrome";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata = {
  title: "Aimmers | Coaching for Class 6-12, CA Foundation and CUET",
  description: "Aimmers Coaching Classes: classroom coaching for Class 6 to 12, CA Foundation and CUET with weekly tests, rank lists and a student dashboard.",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#6D5BD0" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <DemoProvider><SiteChrome>{children}</SiteChrome></DemoProvider>
      </body>
    </html>
  );
}
