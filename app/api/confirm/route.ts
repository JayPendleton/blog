import { NextResponse } from "next/server";
import { supabase } from "../../lib/supabase";

export async function GET(request: Request) {
const url = new URL(request.url);
const token = url.searchParams.get("token");

if (
!token ||
!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token)
) {
return new Response("Invalid confirmation link.", {
status: 400,
});
}

const { data, error } = await supabase
.from("subscribers")
.update({
confirmed: true,
confirmed_at: new Date().toISOString(),
})
.eq("confirmation_token", token)
.select("id")
.maybeSingle();

if (error) {
console.error("Confirmation error:", error);

return new Response("Unable to confirm subscription.", {
status: 500,
});
}

if (!data) {
return new Response("Invalid confirmation link.", {
status: 404,
});
}

return NextResponse.redirect(
new URL("/subscribed_confirmed", request.url)
);
}