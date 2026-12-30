"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import "./subscribe.css";

export default function Subscribe() {
const dialogRef = useRef<HTMLDialogElement>(null);

const [email, setEmail] = useState("");
const [submitted, setSubmitted] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const openModal = () => {
setSubmitted(false);
setError("");
dialogRef.current?.showModal();
};

const closeModal = () => {
dialogRef.current?.close();
};

const handleSubmit = async (
e: FormEvent<HTMLFormElement>
) => {
e.preventDefault();

if (loading) return;

setLoading(true);
setError("");

try {
const response = await fetch("/api/subscribe", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({ email }),
});

const data = await response.json();

if (!response.ok || !data.success) {
throw new Error(
data.error || "Unable to subscribe."
);
}

setEmail("");
closeModal();
setSubmitted(true);
} catch (err) {
setError(
err instanceof Error
? err.message
: "Something went wrong. Please try again."
);
} finally {
setLoading(false);
}
};

return (
<div className="subscribe-wrapper">
<button
type="button"
className="subscribe-trigger"
onClick={openModal}
>
<u>Subscribe</u>
</button>

{submitted && (
<p className="subscribe-success" role="status">
Subscription request sent.
Check your inbox to confirm.
</p>
)}

<dialog
ref={dialogRef}
className="subscribe-modal"
aria-labelledby="subscribe-title"
onClick={(e) => {
if (e.target === e.currentTarget) {
closeModal();
}
}}
>
<div className="subscribe-modal-content">
<button
type="button"
className="subscribe-close"
onClick={closeModal}
aria-label="Close subscription form"
>
×
</button>

<h3 id="subscribe-title">
Stay curious.
</h3>

<p className="subscribe-description">
Receive an email whenever I publish
a new article.
</p>

<form
onSubmit={handleSubmit}
className="subscribe-form"
>
<input
type="email"
name="email"
placeholder="Your email address"
aria-label="Email address"
autoComplete="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
disabled={loading}
/>

<button
type="submit"
className="subscribe-submit"
disabled={loading}
>
{loading ? "Subscribing..." : "Subscribe"}
</button>
</form>

{error && (
<p className="subscribe-error" role="alert">
{error}
</p>
)}

<small className="subscribe-note">
No spam. Unsubscribe at any time.
</small>
</div>
</dialog>
</div>
);
}