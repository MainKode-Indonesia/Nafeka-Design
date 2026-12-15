import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
    variable: "--font-dm-sans",
    subsets: ["latin"],
    display: "swap",
    weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
    title: "Nafeka Design — Studio Desain Grafis, UI/UX & Pengembangan Web",
    description:
        "Nafeka Design menghadirkan layanan desain grafis, identitas merek, UI/UX, dan website modern yang dirancang khusus untuk mendorong pertumbuhan bisnis Anda.",
    openGraph: {
        title: "Nafeka Design — Studio Desain Grafis, UI/UX & Pengembangan Web",
        description:
            "Nafeka Design menghadirkan layanan desain grafis, identitas merek, UI/UX, dan website modern untuk bisnis Anda.",
        type: "website",
    },
    icons: {
        icon: "/favicon.ico",
        apple: "/nafeka-logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="id" className="scroll-smooth">
            <body
                className={`${plusJakartaSans.variable} ${dmSans.variable} font-sans antialiased bg-[#0A0A0A] text-white selection:bg-lime-400 selection:text-neutral-950`}
            >
                {children}
            </body>
        </html>
    );
}
