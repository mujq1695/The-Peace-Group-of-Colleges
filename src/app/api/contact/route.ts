import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  phone?: string;
  email?: string;
  campus?: string;
  message?: string;
};

export async function POST(request: Request) {
  const body: ContactPayload = await request.json();

  if (!body.name || !body.phone || !body.email || !body.message) {
    return NextResponse.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 }
    );
  }

  // TODO: forward to email/CRM once a provider is chosen.
  console.log("Contact form submission:", body);

  return NextResponse.json({ ok: true });
}
