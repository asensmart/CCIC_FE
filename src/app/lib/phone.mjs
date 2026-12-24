export function whatsapp(number = process.env.NEXT_PUBLIC_WHATSAPP_NUM) {
  const digits = String(number || "7550052019").replace(/\D/g, "");
  return "https://wa.me/" + (digits.length === 10 ? "91" : "") + digits;
}
