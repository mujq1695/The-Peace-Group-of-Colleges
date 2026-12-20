import { answerLookup } from "@/lib/applications/lookup";
import { findApplication } from "@/lib/applications/store";

// POST, so the phone number stays out of web addresses and server logs.
export async function POST(request: Request) {
  return answerLookup(request, findApplication);
}
