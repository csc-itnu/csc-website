# Cyber Security Club, Nirma University

The club website. Built with Next.js, Tailwind CSS and a lot of dithering.

## Run it

You need Node.js 22 and [pnpm](https://pnpm.io). Use pnpm for everything here.

```sh
pnpm install
pnpm run dev
```

Then open http://localhost:3000.

| Command              | What it does                                                                                         |
| -------------------- | ---------------------------------------------------------------------------------------------------- |
| `pnpm run dev`       | Starts the site for development                                                                      |
| `pnpm run build`     | Builds the site for production                                                                       |
| `pnpm run start`     | Serves the production build                                                                          |
| `pnpm run lint`      | Checks the code style                                                                                |
| `pnpm run typecheck` | Checks the types                                                                                     |
| `pnpm run test`      | Runs the browser tests against the production build. Needs Google Chrome, and `pnpm run build` first |

| `pnpm run social-images` | Redraws the images shown when a page is shared. Start the site first, and pass its address if it isn't on port 3000 |
| `pnpm run deck-pdf` | Remakes `public/csc-pitch-deck.pdf` from the `/deck` page. Start the site first, and pass its address if it isn't on port 3000 |

## Change the content

| To change                | Edit                                        |
| ------------------------ | ------------------------------------------- |
| Links, email, navigation | `lib/site.ts`                               |
| Events and their photos  | `lib/events.ts`                             |
| Competition results      | `lib/achievements.ts`                       |
| Team members             | `lib/team.ts`, with photos in `public/team` |
| Daily cipher messages    | `lib/cipher.ts`                             |
| Phishing game messages   | `lib/phish.ts`                              |
| Sponsorship deck         | `lib/deck.ts` for numbers, prices and dates, `app/deck/page.tsx` for slides. Then `pnpm run deck-pdf` |

## Where things are

- `app`: one folder per page
- `components/site`: components written for this site
- `components/dithercn` and `components/reactbits`: components installed from [dithercn](https://dithercn.dev) and [React Bits](https://reactbits.dev), with small fixes
- `lib/dither`: the dithering engine
- `tests`: browser and accessibility tests

## Search engines

- `lib/site.ts` holds the site address. Change `url` there, and the sitemap address in `public/robots.txt`, if the domain changes.
- `lib/seo.ts` holds page descriptions, share cards and structured data.
- Set `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` where the site is hosted, then submit `/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

There are a few things hidden on the site. The tests in `tests/play.spec.ts` give them away.
