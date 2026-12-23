import type { Metadata } from "next";
import "@/app/globals.css";

// Canonical/OpenGraph URLs are resolved against this base. Set it explicitly in
// the deploy workflow; the default is the GitHub Pages URL.
const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://emilkrebs.github.io/bipoc-website/";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: "BIPoC Climate Justice Conference 2025",
    description:
        "Join us at the BIPoC Climate Justice Conference — Sept 11–15, 2025. A summit centred on BIPOC voices in climate justice.",
    creator: "Emil Krebs",
    robots: "follow, index",
    openGraph: {
        type: "website",
        title: "BIPoC Climate Justice Conference 2025",
        description:
            "Join us at the BIPoC Climate Justice Conference — Sept 11–15, 2025. A summit centred on BIPOC voices in climate justice.",
        images: [
            {
                url: "opengraph.webp",
                width: 1200,
                height: 630,
                alt: "BIPoC Climate Justice Conference 2025 poster",
            },
        ],
    },
};

export default async function RootLayout({
    children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    return (
        <>
            {children}
        </>
    );
}
