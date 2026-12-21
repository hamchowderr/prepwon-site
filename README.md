# prepwon website

The public website at [prepwon.com](https://prepwon.com). Next.js, Tailwind CSS and shadcn/ui. The app is at [app.prepwon.com](https://app.prepwon.com); its code is in [hamchowderr/prepwon](https://github.com/hamchowderr/prepwon).

## Develop

```bash
npm ci
npm run dev        # http://localhost:3000
npm run check      # types and unit tests
npm run build && npm run test:e2e
```

The Start Free forms and Sign In links open the app. Its address is `APP_URL` in `src/lib/site.ts`; `next.config.ts` forwards `/sign-in` and `/app` there.
