import { supabase } from "../../lib/supabase";

export async function GET(request: Request) {
const token = new URL(request.url)
.searchParams.get("token");

if (!token || !/^[0-9a-f-]{36}$/i.test(token)) {
return new Response("Invalid unsubscribe link.", {
status: 400,
});
}

return new Response(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport"
content="width=device-width, initial-scale=1">
<title>Unsubscribe | Jay P</title>
</head>
<body style="font-family:system-ui;
text-align:center;padding:80px 24px;">
<h1>Unsubscribe?</h1>
<p>You will no longer receive new article updates.</p>
<form method="POST">
<button type="submit">Unsubscribe</button>
</form>
</body>
</html>
`, {
headers: {
"Content-Type": "text/html; charset=utf-8",
"Cache-Control": "no-store",
"Referrer-Policy": "no-referrer",
},
});
}

export async function POST(request: Request) {
const token = new URL(request.url)
.searchParams.get("token");

if (!token || !/^[0-9a-f-]{36}$/i.test(token)) {
return new Response("Invalid unsubscribe link.", {
status: 400,
});
}

const { error } = await supabase
.from("subscribers")
.delete()
.eq("unsubscribe_token", token);

if (error) {
return new Response("Unable to unsubscribe.", {
status: 500,
});
}

return new Response(
"You have been unsubscribed from Jay P."
);
}
