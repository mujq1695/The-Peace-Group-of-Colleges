import { NextResponse } from "next/server";

const MAX_BODY_LENGTH = 20_000;

/**
 * Reads a public form's JSON body, refusing oversized or malformed ones and bots that fill in the
 * hidden "website" field. Returns the body, or the error response to send back.
 */
export async function readFormBody(
  request: Request
): Promise<{ body: unknown } | { response: NextResponse }> {
  const invalid = () =>
    NextResponse.json({ ok: false, error: "invalid-request" }, { status: 400 });
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_LENGTH) {
      return { response: NextResponse.json({ ok: false, error: "too-large" }, { status: 413 }) };
    }
    const body: unknown = JSON.parse(text);
    if (body && typeof body === "object" && "website" in body && body.website) {
      return { response: invalid() };
    }
    return { body };
  } catch {
    return { response: invalid() };
  }
}
