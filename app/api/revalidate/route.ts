import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

/**
 * Called by a Sanity webhook whenever content is created, updated or deleted.
 * Almost every document type feeds several pages (siteConfig feeds all of them),
 * so the whole site is refreshed; pages are rebuilt on their next visit.
 */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("SANITY_WEBHOOK_SECRET is not set, so webhooks are rejected.");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  try {
    // No need to wait for Sanity's CDN: the site reads from the live API (useCdn: false).
    const { isValidSignature } = await parseBody(request, secret, false);
    if (!isValidSignature) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  } catch (error) {
    console.error("Could not read the Sanity webhook:", error);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ revalidated: true });
}
