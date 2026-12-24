import { route } from "@/app/lib/api.mjs";

export const POST = route("category/areas", ["brand", "category"], true);
