import { NextResponse } from "next/server"

// The number lives only in this file so it can't end up in a page, its
// prefetch data or a client bundle, all of which are the same for everyone.
const whatsappNumber = "18768645682"

export const dynamic = "force-dynamic"

// Cloudflare sets CF-IPCountry on every request. It is XX when the country is
// unknown and T1 for Tor, so anything other than JM gets no number.
export async function GET(request: Request) {
  const inJamaica = request.headers.get("cf-ipcountry") === "JM"

  return NextResponse.json(
    { number: inJamaica ? whatsappNumber : null },
    { headers: { "Cache-Control": "private, no-store" } },
  )
}
