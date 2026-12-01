"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import PageTransition from "@/components/PageTransition";

export default function SiteLayout({ children }) {
    const pathname = usePathname();
    const isAdminPage = pathname.startsWith("/admin");
    const WHATSAPP = "https://wa.me/918000576969";
    const INSTAGRAM = "https://www.instagram.com/skik_international";

    // Keep admin pages separate from the public website layout.
    if (isAdminPage) {
        return children;
    }

    return (
        <>
            <PageTransition />
            <Navbar />
            <main id="site-content">{children}</main>
            <Footer />

            {/* FLOATING SKIK SOCIAL LAUNCHER */}
            <div className="skik-social-launcher animate-bounce">

                {/* SKIK LOGO */}
                <div className="skik-logo-launch">
                    <img src="/logo.png" alt="SKIK International" />
                </div>

                {/* WHATSAPP */}
                <a
                    href={`${WHATSAPP}?text=${encodeURIComponent(
                        "Hello SKIK International, I would like to discuss my plans for Abroad."
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat with SKIK International on WhatsApp"
                    className="skik-social-icon skik-whatsapp animate-bounce"
                >
                    <img src="/whatsapp.png" alt="WhatsApp" />
                </a>

                {/* INSTAGRAM */}
                <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Follow SKIK International on Instagram"
                    className="skik-social-icon skik-instagram animate-bounce"
                >
                    <img src="/instagram-logo.png" alt="Instagram" />
                </a>

            </div>
        </>
    );
}