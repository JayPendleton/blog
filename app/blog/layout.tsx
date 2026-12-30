import type { ReactNode } from "react";
import Link from "next/link";
import Subscribe from "../components/subscribe";
import "./blog.css";

export default function BlogLayout({
children,
}: {
children: ReactNode;
}) {
return (
<>
<nav className="blog-navigation">
<Link href="/" className="blog-home-link">
← Home
</Link>

<Subscribe />
</nav>

{children}
</>
);
}