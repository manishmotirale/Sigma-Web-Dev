import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";


const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Admin Page : Facebook connect with friends and the world around you on Facebook",
    description: "Admin Page : Facebook helps you connect and share with the people in your life.",
};

export default function RootLayout({ children }) {
    return (
        <>
        <NavBar />
            <span>Admin Navbar</span>
            {children}
            <Footer />
        </>
    );
}
