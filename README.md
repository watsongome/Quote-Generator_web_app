# Quote-Generator

A one-button random quote app built with Next.js (App Router), React, TypeScript,
Tailwind CSS and Lucide icons. Quotes come from https://dummyjson.com/quotes/random.

## Run

    npm install
    npm install lucide-react
    npm run dev

Open http://localhost:3000.

## Structure

- `app/page.tsx`: screen and loading/error state
- `app/api/quote/route.ts`: proxy to the quote API
- `lib/quotes.ts`: quote type and fetching
- `components/`: header, quote card, button, features
- `public/images/mountain-sunset.jpg`: background (replace to change it)

## Check before release

    npm run lint
    npm run build

## Author

Designed and developed by [Watson Gome](https://watsongome-portfolio.vercel.app/).

## License

Licensed under the [PolyForm Noncommercial License 1.0.0](LICENSE.md).
