import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/componets/NavBar";
import SessionWrapper from "@/componets/SessionWrapper";
import Footer from "@/componets/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Get me a Chai - Fund your projects with chai",
  description: "Website For Chai Lovers",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className="min-h-[85vh] bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white">
        <SessionWrapper>
          <NavBar />
          <div className="min-h-[85vh] bg-[#000000] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px] text-white">
            {children}
          </div>
          <Footer />
        </SessionWrapper>
      </body>
    </html>
  );
}
