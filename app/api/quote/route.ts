import { connection } from "next/server";
import { fetchRandomQuote } from "@/lib/quotes";

export async function GET() {
  // Run on every request, never at build time.
  await connection();

  try {
    return Response.json(await fetchRandomQuote(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Quote service unavailable" }, { status: 502 });
  }
}
