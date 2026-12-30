import RSS from "rss";
import { content } from "../data/content";

export const dynamic = "force-static";

const SITE_URL = "https://jaypendletons.com";

function parseDate(value: string): Date {
const cleaned = value.replace(
/(\d+)(st|nd|rd|th)\b/gi,
"$1"
);

return new Date(cleaned + " UTC");
}

export async function GET() {
const feed = new RSS({
title: "Jay P",
description:
"Exploring technology, culture, and society.",
site_url: SITE_URL,
feed_url: `${SITE_URL}/rss.xml`,
language: "en-us",
ttl: 60,
});

const blogPosts = content
.filter((item) => item.section === "blog")
.map((post) => ({
...post,
publishedDate: parseDate(post.year),
}))
.filter(
(post) =>
!Number.isNaN(post.publishedDate.getTime()) &&
post.publishedDate.getTime() <= Date.now()
)
.sort(
(a, b) =>
b.publishedDate.getTime() -
a.publishedDate.getTime()
);

blogPosts.forEach((post) => {
const url = `${SITE_URL}/blog/${post.slug}`;

feed.item({
title: post.title,
description: post.description,
url: url,
guid: url,
date: post.publishedDate,
});
});

return new Response(
feed.xml({ indent: true }),
{
headers: {
"Content-Type":
"application/rss+xml; charset=utf-8",
},
}
);
}