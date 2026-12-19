import type { APIRoute } from "astro"
import { site } from "../site"

export const GET: APIRoute = () => {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${site.name}`,
    `TEL;TYPE=CELL:${site.phoneInternational}`,
    "END:VCARD",
    "",
  ].join("\r\n")

  return new Response(vcard, {
    headers: { "Content-Type": "text/vcard; charset=utf-8" },
  })
}
