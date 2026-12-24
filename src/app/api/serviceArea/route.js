import { route } from "@/app/lib/api.mjs";

export const POST = route("serviceArea", ["brand", "category", "serviceArea"]);
