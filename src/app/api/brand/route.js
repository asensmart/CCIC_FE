import { route } from "@/app/lib/api.mjs";

export const POST = route("brand", ["brandName"]);
export const GET = route("brand", ["brandName"], true);
