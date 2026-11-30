# LabBridge

A 3D science lab in the browser, for students who don't have one. You walk up to **Dr. Curie**, the AI lab manager, choose a practical, and do it with your own hands at a realistic bench. She explains why each step matters, shows what each mistake does to your result, and marks your work like an examiner.

There are nine practicals across three subjects:
- **Biology:** microscopy, osmosis.
- **Chemistry:** titration, flame tests, rates of reaction, chromatography, accurate weighing.
- **Physics:** Ohm's law, the pendulum.

The lab runs on phones and laptops. Dr. Curie keeps helping offline.

## Run locally
```bash
bun install                    # or npm install
cp .env.example .env.local     # optional: GEMINI_API_KEY for Dr. Curie's online answers
bun run dev                    # http://localhost:3000
```
Without an AI key the whole lab works, and Dr. Curie answers from her offline knowledge.

## AI provider (Dr. Curie)
| Variable | Purpose |
|---|---|
| `GEMINI_API_KEY` | Google Gemini (default provider) |
| `AI_PROVIDER=bedrock` | Use Amazon Bedrock instead. If Bedrock fails, it falls back to Gemini, then to offline. |
| `BEDROCK_MODEL_ID` | Default `amazon.nova-lite-v1:0` |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Bedrock credentials. On Amplify, use the `LB_AWS_*` names or a compute role. |

## Deploy
- **Vercel:** push to `main`.
- **AWS Amplify Hosting:** connect the GitHub repo. The build is defined in `amplify.yml`. The architecture is in `docs/images/aws-architecture.png`.

## How it's built
| Area | Where |
|---|---|
| Practicals: steps, mistakes, scoring | `lib/experiments.ts`, `lib/practicalMeta.ts` |
| Lab state and the science models (pH, circuits, Rf …) | `lib/labStore.ts` |
| Click-to-do benches and first-person hands | `lib/workbench/*` |
| Dr. Curie: brain, offline knowledge, 3D character | `lib/curie.ts`, `lib/curieKnowledge.ts`, `lib/curieNPC.ts` |
| AI endpoint (Gemini / Bedrock, rate-limited, streaming) | `app/api/assistant/route.ts` |
| 3D scene, HUD, four shared tables | `components/Lab3DScene.tsx` |
| Landing page, practical picker, practical page | `components/LandingPage.tsx`, `PracticalLibrary.tsx`, `ExperimentPanel.tsx` |

## Tests
With `bun run dev -- -p 3100` running:
```bash
node tools/tests/practicals.mjs     # practical logic and journey (Playwright)
node tools/tests/persona-sweep.mjs  # click every bench, viewports, chaos clicking, slow network
```

## Docs
- `docs/PRACTICALS.md`: the science behind each practical, and what is simplified.
- `docs/AUDIT.md`: the audit, with what's fixed and what's still open.
- `docs/CURIE_PLAN.md`: the Dr. Curie design.
- `docs/PITCH_APPLICATION.md`: the AWS Pitch-a-thon application pack.
- `docs/ASSET_SPEC.md`: the 3D model spec. `tools/blender/` holds the model scripts.
- `ad/`: the promo video (Remotion).
