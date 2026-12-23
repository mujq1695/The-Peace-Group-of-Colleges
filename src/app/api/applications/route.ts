import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { ADMISSION_SESSION } from "@/data/admissions";
import { deliverApplication } from "@/lib/applications/deliver";
import {
  buildApplicationRecord,
  readApplicationValues,
  validateApplication,
} from "@/lib/applications/validation";
import { isFlooding, tooManyRequests } from "@/lib/rateLimit";
import { readFormBody } from "@/lib/readFormBody";

// Per visitor in 15 minutes. Generous, because a school office or a computer lab shares one address.
const MAX_APPLICATIONS = 30;

// No 0/O, 1/I/L: references get read out over the phone.
const REFERENCE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function createReference(): string {
  const code = Array.from(
    { length: 6 },
    () => REFERENCE_ALPHABET[randomInt(REFERENCE_ALPHABET.length)]
  ).join("");
  return `PG-${ADMISSION_SESSION.slice(0, 4)}-${code}`;
}

export async function POST(request: Request) {
  const result = await readFormBody(request);
  if ("response" in result) return result.response;

  const now = new Date();
  const values = readApplicationValues(result.body);
  const errors = validateApplication(values, now);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  if (await isFlooding("apply", request.headers, MAX_APPLICATIONS)) return tooManyRequests();

  const record = buildApplicationRecord(values, {
    reference: createReference(),
    session: ADMISSION_SESSION,
    submittedAt: now.toISOString(),
  });

  const delivery = await deliverApplication(record);
  if (delivery.result === "duplicate") {
    const { campusSlug, status } = delivery.existing;
    return NextResponse.json(
      { ok: false, error: "duplicate", campusSlug, status },
      { status: 409 }
    );
  }
  if (delivery.result === "failed") {
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }
  return NextResponse.json(
    { ok: true, reference: record.reference, trackable: delivery.trackable },
    { status: 201 }
  );
}
