This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Location redirects

Location detection is disabled by default, so `/` remains the global version of
the site. To enable location redirects, set both variables to `true`:

```env
LOCATION_REDIRECT_ENABLED=true
NEXT_PUBLIC_LOCATION_REDIRECT_ENABLED=true
```

The server-side proxy uses the deployment's city header when available. If no
city header is available, the global page requests browser geolocation and
redirects to a supported city when it can be identified. This fallback works
on `http://localhost:3000` as well as production HTTPS.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Chatbot real-time connection

The site-wide chat launcher offers both 24×7 chat and live video chat. It proxies `/api/chat/*`
to the chatbot app, so set `CHATBOT_API_URL` to that server URL. Video calls require the chatbot
database migrations and the shared realtime service. Set
`NEXT_PUBLIC_CHAT_REALTIME_URL` to the browser-reachable service URL in this app's environment
(for example, `http://localhost:5002` in local development). Configure the same URL in the CMS and
chatbot apps, and add this website's exact origin to `CHATBOT_REALTIME_ALLOWED_ORIGINS` in the
chatbot service environment. If the realtime service is unavailable, the widget continues checking
for agent replies through the existing REST API. The website hosts video-call invitation links at
`/video-call/invite/:inviteToken`. Opt-in recordings are created locally in the requesting browser;
after recording stops, a download link remains available in the call.
The 24×7 chat restores conversation history per city, supports city-aware FAQ search and consented
travel enquiries, and forwards messages to the agent queue during staffed hours.
Chat sessions and both live and scheduled video calls carry the city selected on the current
website route. The chatbot uses that city for agent routing and city-specific FAQ answers, with
global FAQs as fallback.

## CMS website cache revalidation

To clear cached website content immediately after a CMS publish or update,
configure `REVALIDATE_SECRET` in this website's server environment and set the
same server-only value in the CMS environment. The CMS also needs
`WEBSITE_ORIGIN` pointing to this website (for example,
`http://localhost:3000` locally). Never expose the secret through a
`NEXT_PUBLIC_*` variable. Restart both apps after changing these values.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
