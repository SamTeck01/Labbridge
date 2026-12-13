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

## 6. Agreed prices (premium)

| Who | What they get | Price | AWS cost per year | Margin |
|---|---|---|---|---|
| Secondary student (paid by the school) | Every WAEC/NECO practical | **₦2,500 per term** (₦7,500 a year) | ≈ ₦900 | ≈ 88% |
| University student (paid via the department) | The practicals for their course | **₦12,000 per year** | ≈ ₦600 | ≈ 95% |
| Lecturer | Class dashboard: assign, track and mark practicals | **₦15,000 per year** | ≈ ₦300 | ≈ 98% |
| Researcher | Custom setups, repeated runs, data export | **₦60,000 per year** | ≈ ₦3,000 | ≈ 95% |
| Any student (free plan) | 3 starter practicals, limited Dr. Curie questions a day, score only | **Free** | ≈ ₦100–200 | |
| Department | A custom practical built for its course | **One-off build fee** (~1–2 weeks of work each) | | |

Example: one university department with 200 students and 5 lecturers = 200 × ₦12,000 + 5 × ₦15,000 = **₦2.475M a year**.

## 7. What the team should confirm

- **The prices:** ask 2–3 school owners and one head of department if ₦1,000 a term (or ₦1,500 a semester) is affordable. If they say yes too quickly, it's too low.
- **The exchange rate:** recheck the naira rate on the day.
- **AWS list prices:** double-check them on the AWS pricing pages before quoting them as final.

## 8. Growth plan to 2030 (for judges' questions)

| | 2027 | 2028 | 2029 | 2030 |
|---|---|---|---|---|
| Paying secondary schools / students | 10 / 1,000 | 80 / 8,000 | 400 / 40,000 | 1,500 / 150,000 |
| Paying university departments / students | 2 / 400 | 15 / 3,000 | 60 / 12,000 | 150 / 30,000 |
| Lecturers / researchers | 10 / 5 | 75 / 20 | 300 / 60 | 750 / 150 |
| Free-plan students | 3,000 | 20,000 | 100,000 | 320,000 |
| **Total students** | **4,400** | **31,000** | **152,000** | **500,000** |
| **Revenue** | ₦12.8M | ₦98M | ₦452M | **₦1.5B** |
| AWS cost | ₦1.5M | ₦12M | ₦55M | ₦200M |
| Team, sales and operations | ₦7M | ₦40M | ₦200M | ₦650M |
| **Profit** | ₦4M | ₦46M | ₦197M | **≈ ₦650M** |

Assumptions: about 100 students per school; free users about 2× paying users; the team grows from 4 to about 40 people by 2030. Practicals completed in 2030 ≈ 180,000 paying × 10 + 320,000 free × 3 ≈ 2.8M a year.
