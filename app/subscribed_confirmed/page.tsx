import Link from "next/link";

export default function Subscribed() {
return (
<main
style={{
minHeight: "80vh",
display: "flex",
flexDirection: "column",
justifyContent: "center",
alignItems: "center",
textAlign: "center",
padding: "24px",
}}
>
<h1>You're subscribed.</h1>

<p>
You'll receive an email whenever I publish
a new article.
</p>

<p>Stay curious.</p>

<Link href="https://www.jaypendletons.com/">
<u>Back to home</u>
</Link>
</main>
);
}
