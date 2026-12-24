import { route } from "@/app/lib/api.mjs";

export const POST = route("category/brand", ["brandName"], true);
