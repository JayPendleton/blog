"use client";

import { useRef, useState } from "react";
import "./subscribe.css";

export default function Subscribe() {
const dialogRef = useRef<HTMLDialogElement>(null);

const [email, setEmail] = useState("");
const [submitted, setSubmitted] = useState(false);

const openModal = () => {
setSubmitted(false);
dialogRef.current?.showModal();
};

const closeModal = () => {
dialogRef.current?.close();
};

const handleSubmit = () => {
setSubmitted(true);
closeModal();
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

{/* <span className="subscribe-label">
THE NEWSLETTER
</span> */}

<h3 id="subscribe-title">
Stay curious.
</h3>

<p className="subscribe-description">
Receive an email whenever I publish
a new article.
</p>

<form
action="https://api.follow.it/subscription-form/j1.eyJhbGciOiJkaXIiLCJlbmMiOiJBMjU2R0NNIiwia2lkIjoiazEifQ..Qs-Wx9SLNZGhj0r8.JGA8Dr2IudX1CimhOJP0ouEzZoQTGQPPfXMcsxfTwXLUdHBUR-mcVMK-DNGbQX-sJwEGbgRhTXjNzHaJ.2YzRGiXHPXPAOdRHlYNJtA/8"
method="post"
// target="subscription-frame"
// onSubmit={handleSubmit}
className="subscribe-form"
>
<input
type="email"
name="email_address"
placeholder="Your email address"
aria-label="Email address"
autoComplete="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
required
/>

<button
type="submit"
className="subscribe-submit"
>
Subscribe
</button>
</form>

<small className="subscribe-note">
No spam. Unsubscribe at any time.
</small>

</div>
</dialog>

<iframe
name="subscription-frame"
title="Subscription response"
hidden
/>

</div>
);
}
