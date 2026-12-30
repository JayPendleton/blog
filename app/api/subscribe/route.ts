import { NextResponse } from "next/server";
import { supabase } from "../../lib/supabase";
import { resend } from "../../lib/resend";

export async function POST(request: Request) {
try {
const body = await request.json();

const email =
typeof body.email === "string"
? body.email.trim().toLowerCase()
: "";

if (
email.length > 254 ||
!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
) {
return NextResponse.json(
{ error: "Please enter a valid email." },
{ status: 400 }
);
}

const { error: insertError } = await supabase
.from("subscribers")
.upsert(
{ email },
{ onConflict: "email", ignoreDuplicates: true }
);

if (insertError) throw insertError;

const { data: subscriber, error: dbError } =
await supabase
.from("subscribers")
.select("confirmed, confirmation_token")
.eq("email", email)
.single();

if (dbError) throw dbError;

if (subscriber.confirmed) {
return NextResponse.json({ success: true });
}

const confirmUrl =
`${process.env.SITE_URL}/api/confirm` +
`?token=${subscriber.confirmation_token}`;

const { error: emailError } =
await resend.emails.send({
from: process.env.EMAIL_FROM!,
to: email,
subject: "Confirm your subscription",
html: `
<h2>Stay curious.</h2>

<p>Thanks for subscribing to Jay P.</p>

<p>Confirm your email to receive updates
whenever I publish something new.</p>

<p>
<a href="${confirmUrl}">
Confirm subscription
</a>
</p>

<p>If you didn't subscribe, you can
ignore this email.</p>

<p>— Jay</p>
`,
});

if (emailError) throw emailError;

return NextResponse.json({ success: true });
} catch (error) {
console.error("Subscription error:", error);

return NextResponse.json(
{ error: "Something went wrong. Please try again." },
{ status: 500 }
);
}
}
