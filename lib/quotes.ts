export interface Quote {
  id: number;
  quote: string;
  author: string;
}

const QUOTE_API_URL = "https://dummyjson.com/quotes/random";

function isQuote(data: unknown): data is Quote {
  const q = data as Partial<Quote> | null;
  return (
    typeof q?.id === "number" &&
    typeof q.quote === "string" &&
    typeof q.author === "string"
  );
}

async function requestQuote(url: string, signal: AbortSignal): Promise<Quote> {
  const response = await fetch(url, { cache: "no-store", signal });
  if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);

  const data: unknown = await response.json();
  if (!isQuote(data)) throw new Error("Unexpected quote format");
  return data;
}

/** Server side: calls the external API. */
export const fetchRandomQuote = () =>
  requestQuote(QUOTE_API_URL, AbortSignal.timeout(8000));

/** Browser side: calls our own route handler. */
export const getQuote = () =>
  requestQuote("/api/quote", AbortSignal.timeout(10000));
