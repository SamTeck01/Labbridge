# LabBridge: AWS running costs and pricing

Prepared for the Hult Prize preliminaries. All figures use AWS **us-east-1 list prices** and **₦1,600 = $1** (rounded up to be safe). Check both before quoting them as final.

## 1. What we measured in the app

| Item | Measured | Where it comes from |
|---|---|---|
| 3D models and images, first visit | ~2.2 MB | `public/` (Dr. Curie's model alone is 0.9 MB) |
| App code, first visit | ~1.5 MB (estimate, compressed) | Next.js + Three.js bundle |
| Repeat visits | ~0.5 MB | The app installs as a PWA, so models are cached on the phone |
| One question to Dr. Curie | ~3,000 tokens in, ~200 out (max 4,500 in / 400 out) | `app/api/assistant/route.ts`: last 12 messages, 400-token reply cap |

The 3D lab runs on the student's own device. AWS only serves the files once and answers Dr. Curie's questions, which is why costs are tiny.

## 2. AWS prices used

| Service | What it does for us | Price |
|---|---|---|
| Amazon Bedrock, Nova Lite | Dr. Curie's AI | $0.06 per 1M input tokens, $0.24 per 1M output tokens |
| Amplify Hosting: data transfer | Sends the app and 3D models | $0.15 per GB |
| Amplify Hosting: server requests | Runs the Dr. Curie API | $0.30 per 1M requests, plus $0.20 per GB-hour of run time |
| Amplify Hosting: builds | Each deploy from GitHub | $0.01 per build minute |
| Cognito (planned) | Sign-in for the dashboard | Free up to 10,000 monthly users |
| DynamoDB (planned) | Saving progress | On-demand, a few cents at our scale |

## 3. Cost per user, per term

| User | Assumed use per term | Dr. Curie questions | AI cost | Hosting cost | **Total** | **In naira** |
|---|---|---|---|---|---|---|
| Secondary school student (SS1–SS3) | 8 practicals, ~10 sessions | ~80 | $0.018 | $0.017 | **$0.035** | **≈ ₦56** |
| University student | 12 practicals, ~15 sessions | ~150 | $0.034 | $0.035 | **$0.069** | **≈ ₦110** |
| Teacher / lecturer | Dashboard, assigning practicals, demos | ~30 | $0.007 | $0.006 | **$0.013** | **≈ ₦21** |
| Researcher | Heavy use, repeated runs, data exports | ~400 | $0.090 | $0.080 | **$0.17** | **≈ ₦272** |

How a line is worked out (university student):
- **AI:** 150 questions × 3,000 tokens = 450,000 input tokens × $0.06/M = $0.027. Plus 150 × 200 = 30,000 output tokens × $0.24/M = $0.007. Total $0.034.
- **Hosting:** ~15 MB of downloads × $0.15/GB = $0.002. Plus 150 API calls × ~4 s of run time ≈ 0.17 GB-hours × $0.20 = $0.033. Total ≈ $0.035.

Even a heavy university user costs **about ₦110 a term**, and a secondary school student about ₦56. The ≈ ₦100 cost to serve on the deck is right, and slightly cautious.

## 4. Fixed monthly costs (whatever the number of users)

| Item | Per month |
|---|---|
| Builds (~30 deploys × 5 min) | ~$1.50 |
| Domain name (labbridge.com.ng or similar) | ~$1.50 |
| Monitoring and logs (CloudWatch) | ~$1–3 |
| **Total** | **≈ $5/month (≈ ₦8,000)** |

## 5. Total AWS bill as we grow (per term, about 4 months)

| Students using it | Variable cost | Fixed cost | **AWS bill per term** |
|---|---|---|---|
| 1,000 (the pilot) | ~$50 | ~$20 | **≈ $70 (₦112,000)** |
| 10,000 | ~$500 | ~$20 | **≈ $520 (₦830,000)** |
| 100,000 (2030 scale) | ~$5,000 | ~$40 | **≈ $5,000 (₦8M)** |

During the pilot, our **$100 of AWS credits** and the AWS free tier cover almost all of this.

## 6. Recommended prices

AWS is not what drives the price; at ~₦100 per student it is almost nothing. The real costs are people: visiting schools, training teachers and support. So we price on **what schools can pay and what the alternatives cost**, not on AWS.

| Who pays | For whom | Suggested price | Margin after AWS |
|---|---|---|---|
| Secondary schools | Each SS1–SS3 student | **₦1,000 per student per term** (minimum 30 students) | ~94% |
| Universities / departments | Each student on a lab course | **₦1,500 per student per semester** | ~93% |
| Teachers and lecturers | Dashboard and assigning practicals | **Free** with their school's licence | |
| Researchers / research groups | Heavy use and data export | **₦25,000 per group per term** (up to 10 people) | ~89% |
| Sponsors (CSR, NGOs) | Schools with no lab | **₦1,000 per student per term**, same as schools | ~94% |
| Students on their own | Everything | **Free, always** | |

How it compares: a ₦1,000-a-term seat is about the cost of one textbook photocopy pack. Equipping a real school lab costs millions of naira, and foreign virtual labs are billed in dollars.

**For the deck (slides 8 and 9), use: ₦1,000 per student per term. Cost to serve ≈ ₦100. Gross margin ≈ 90%.**

## 7. What the team should confirm

- **The prices:** ask 2–3 school owners and one head of department if ₦1,000 a term (or ₦1,500 a semester) is affordable. If they say yes too quickly, it's too low.
- **The exchange rate:** recheck the naira rate on the day.
- **AWS list prices:** double-check them on the AWS pricing pages before quoting them as final.
