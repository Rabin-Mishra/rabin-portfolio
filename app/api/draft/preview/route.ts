import { timingSafeEqual, createHash } from "node:crypto";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { urlSearchParamPreviewSecret, validatePreviewUrl } from "@sanity/preview-url-secret";
import { client } from "@/sanity/lib/client";

// Hashing first gives both sides the same length, which timingSafeEqual requires.
function safeEqual(a: string, b: string): boolean {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
}

/**
 * Two ways in, both checked on the server:
 *  - ?secret=<SANITY_PREVIEW_SECRET>, for links opened by hand
 *  - ?sanity-preview-secret=<value>, a one-hour secret that the Studio Preview tab
 *    creates in Sanity as the signed-in editor. It is looked up with the API token.
 * Preview mode is off altogether when SANITY_PREVIEW_SECRET is not set.
 */
async function isAuthorised(request: Request, searchParams: URLSearchParams): Promise<boolean> {
  const previewSecret = process.env.SANITY_PREVIEW_SECRET;
  if (!previewSecret) return false;

  const secret = searchParams.get("secret");
  if (secret !== null) return safeEqual(secret, previewSecret);

  if (!searchParams.get(urlSearchParamPreviewSecret)) return false;

  const token = process.env.SANITY_API_READ_TOKEN || process.env.SANITY_API_TOKEN;
  if (!token) {
    console.error("Studio preview needs SANITY_API_READ_TOKEN to check the preview secret.");
    return false;
  }

  try {
    const { isValid } = await validatePreviewUrl(client.withConfig({ token }), request.url);
    return isValid;
  } catch (error) {
    console.error("Could not validate the Studio preview secret:", error);
    return false;
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  if (!(await isAuthorised(request, searchParams))) {
    return new Response("Invalid secret", { status: 401 });
  }

  const slug = searchParams.get("slug");
  const type = searchParams.get("type");

  // Enable Draft Mode
  const draft = await draftMode();
  draft.enable();

  // Redirect to preview target
  if (type === "post" && slug) {
    redirect(`/blog/${encodeURIComponent(slug)}`);
  } else if (type === "project" && slug) {
    redirect(`/projects/${encodeURIComponent(slug)}`);
  }

  redirect("/");
}
