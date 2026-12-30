import { NextResponse } from "next/server";
import { supabase } from "../../lib/supabase";
import { resend } from "../../lib/resend";
import { content } from "../../data/content";

export const maxDuration = 60;

export async function POST(request: Request) {
const secret = process.env.NOTIFY_SECRET;

if (
!secret ||
request.headers.get("authorization") !==
`Bearer ${secret}`
) {
return NextResponse.json(
{ error: "Unauthorized" },
{ status: 401 }
);
}

try {
const { data: notified, error: notifiedError } =
await supabase
.from("notified_posts")
.select("slug");

if (notifiedError) throw notifiedError;

const notifiedSlugs = new Set(
notified.map((post) => post.slug)
);

const newPosts = content.filter(
(post) =>
post.section === "blog" &&
!notifiedSlugs.has(post.slug)
);

const { data: subscribers, error: subscriberError } =
await supabase
.from("subscribers")
.select("id, email, unsubscribe_token")
.eq("confirmed", true);

if (subscriberError) throw subscriberError;

let emailsSent = 0;

for (const post of newPosts) {
const articleUrl =
`${process.env.SITE_URL}/blog/${post.slug}`;

for (const subscriber of subscribers) {
const { data: delivered, error: deliveryError } =
await supabase
.from("post_deliveries")
.select("subscriber_id")
.eq("post_slug", post.slug)
.eq("subscriber_id", subscriber.id)
.maybeSingle();

if (deliveryError) throw deliveryError;
if (delivered) continue;

const unsubscribeUrl =
`${process.env.SITE_URL}/api/unsubscribe` +
`?token=${subscriber.unsubscribe_token}`;

const { error: sendError } =
await resend.emails.send(
{
from: process.env.EMAIL_FROM!,
to: subscriber.email,
subject: post.title,
text: `
Stay curious.

I've published something new.

${post.title}

${post.description}

Read the article:
${articleUrl}

— Jay

Unsubscribe:
${unsubscribeUrl}
`.trim(),
},
{
idempotencyKey:
`${post.slug}/${subscriber.id}`,
}
);

if (sendError) throw sendError;

const { error: recordError } =
await supabase
.from("post_deliveries")
.upsert({
post_slug: post.slug,
subscriber_id: subscriber.id,
});

if (recordError) throw recordError;

emailsSent++;

await new Promise((resolve) =>
setTimeout(resolve, 600)
);
}

const { error: markError } = await supabase
.from("notified_posts")
.upsert({ slug: post.slug });

if (markError) throw markError;
}

return NextResponse.json({
success: true,
postsNotified: newPosts.length,
emailsSent,
});
} catch (error) {
console.error("Notification error:", error);

return NextResponse.json(
{ error: "Notification failed." },
{ status: 500 }
);
}
}
