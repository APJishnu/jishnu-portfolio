import { endpoints, jsonResponse } from "@/lib/api";
import { profile } from "@/content/profile";

export const dynamic = "force-static";

export function GET() {
  return jsonResponse({
    about: `${profile.name}'s portfolio is also a JSON API. Every section of the site is rendered from these endpoints.`,
    endpoints,
  });
}
