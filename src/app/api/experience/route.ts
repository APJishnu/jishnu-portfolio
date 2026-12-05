import { experienceResponse, jsonResponse } from "@/lib/api";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse(experienceResponse());
}
