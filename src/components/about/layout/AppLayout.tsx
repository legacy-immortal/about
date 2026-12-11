"use client";

import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface AppLayoutProps {
   children: ReactNode;
}

/**
 * About page chrome. Wrapper `data-about-site` scopes `about.css` so the
 * about palette and flat styling do not leak into dashboard routes.
 */
export function AppLayout({ children }: AppLayoutProps) {
   return (
      <div data-about-site="">
         {/* Skip link — keyboard users bypass the header and jump straight to main content. */}
         <a
            href="#main-content"
            className="skip-link"
            tabIndex={0}
         >
            Skip to content
         </a>
         <Header />
         <main
            id="main-content"
            style={{ flex: 1, minHeight: "100dvh", paddingTop: "var(--about-header-h)" }}
         >
            {children}
         </main>
         <Footer />
      </div>
   );
}
