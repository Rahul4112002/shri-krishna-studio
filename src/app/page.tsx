import {
    FloatingNavbar,
    HeroSection,
    ProcessSection,
    SignatureStatement,
    Footer,
} from "@/components";

export default function Home() {
    return (
        <main className="relative">
            {/* Floating Navigation */}
            <FloatingNavbar />

            {/* Hero Section - Cosmic Ascent */}
            <HeroSection />

            {/* Process Section - Flute & Waterfall */}
            <ProcessSection />

            {/* Signature Statement */}
            <SignatureStatement />

            {/* Footer - Eternal Stillness */}
            <Footer />
        </main>
    );
}
