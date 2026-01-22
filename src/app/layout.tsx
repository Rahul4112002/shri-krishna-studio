import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Shri Krishna | Eternal Motion Studio",
    description: "Where rhythm becomes creation. Where divinity meets animation. A premium creative animation studio inspired by the cosmic dance of Shri Krishna.",
    keywords: ["animation studio", "creative", "motion design", "divine", "Krishna", "spiritual", "premium"],
    authors: [{ name: "Eternal Motion Studio" }],
    openGraph: {
        title: "Shri Krishna | Eternal Motion Studio",
        description: "Where rhythm becomes creation. Where divinity meets animation.",
        type: "website",
        locale: "en_US",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
