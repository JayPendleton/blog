import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import ScrollToTop from "./components/ScrollToTop";

const manrope = Manrope({
subsets: ["latin"],
weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
title: "Jay P",
description: "Blog, projects, systems, and notes by Jay P.",
other: {"follow.it-verification-code" :"rJL3QZDHSGC82dMCP3PQ"},
alternates: {
types: {
"application/rss+xml": "/rss.xml",
},

},
};

export default function RootLayout({
children,
}: Readonly<{
children: React.ReactNode;
}>) {
return (
<html lang="en">
<body className={manrope.className}>
<ScrollToTop />
{children}
<Analytics />
</body>
</html>
);
}
