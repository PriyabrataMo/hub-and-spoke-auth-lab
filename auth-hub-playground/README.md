# Auth Hub Playground

Interactive UI for learning hub-and-spoke identity federation. It is a browser-side simulation of the runnable Python lab in [`../auth-hub-lab`](../auth-hub-lab) (same layers, claims and checks), so no backend is needed.

Stack: Bun, Next.js 16 (App Router), Tailwind v4, shadcn/ui (`base-nova` style, Base UI primitives).

## Run

```bash
bun install
bun run dev        # http://localhost:3000
bun test           # engine + mission tests (20)
bun run build
```

## What is in it

| Tab | Purpose |
| --- | --- |
| Login lab | Pick an app and email, step through the 9-hop login, read each token with claims colored by who added them. Break things: hub offline, four attacks. Onboard customers in the hub, edit roles in the spokes, see sessions. 7 missions. |
| Concepts | Glossary: IdP, hub, spoke, organization, home realm discovery, claims, scope vs spoke, costs. |
| Why a hub? | Sliders showing N x M connections without a hub versus N + M with one. |
| Check yourself | 8-question quiz with explanations. |

## Layout

- `lib/engine.ts`: pure simulation (`runFlow`). Signatures use a toy hash so tampering is detectable; real systems use RS256 and JWKS.
- `lib/playground-state.ts`: reducer, sessions and mission rules. Time and randomness are passed in via actions to keep it pure.
- `lib/engine.test.ts`: tests mirroring `auth-hub-lab/tests/test_flow.py` plus mission paths.
- `components/playground/*`: UI. `components/ui/*`: shadcn components.

## Showbug widget

The "Report a problem" button is the [Showbug](https://app.showbugai.com/docs) widget, loaded in `app/layout.tsx`. Its settings come from the environment, not the code:

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SHOWBUG_KEY` | The project's public key (`pk_...`), from the project page in the Showbug dashboard. Unset or empty: the widget is not rendered. |
| `NEXT_PUBLIC_SHOWBUG_API` | The API address from the same snippet (`data-api`). Unset: the attribute is left out and the loader uses its documented default, the script's own origin. |

The key is public (it ships in the page). What protects it is the project's list of allowed origins in Showbug, so a local run or a Vercel preview only works if its origin is listed there.

`NEXT_PUBLIC_` variables are inlined at build time, so a change needs a new build or redeploy.

- Local: `cp .env.example .env.local` and fill in the values. `.env.local` is gitignored.
- Vercel: Project → Settings → Environment Variables, add both for Production (and Preview if previews should show the button), then redeploy. With the CLI: `vercel env add NEXT_PUBLIC_SHOWBUG_KEY production`, same for `NEXT_PUBLIC_SHOWBUG_API`.
- GitHub Actions: the repo has no workflows. If one ever runs `bun run build`, store both as repository variables (Settings → Secrets and variables → Actions → Variables; they are public, so variables rather than secrets) and pass them with `env: NEXT_PUBLIC_SHOWBUG_KEY: ${{ vars.NEXT_PUBLIC_SHOWBUG_KEY }}`.

## Limits

Simulated tokens, not RSA. No PKCE, key rotation or logout propagation yet (lab milestones M6 to M8). Auth0-specific behavior such as how `login_hint` drives Home Realm Discovery is modeled, not verified.
