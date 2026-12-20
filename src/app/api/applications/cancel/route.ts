import { withdrawApplication } from "@/lib/applications/deliver";
import { answerLookup } from "@/lib/applications/lookup";

export async function POST(request: Request) {
  return answerLookup(request, withdrawApplication);
}
