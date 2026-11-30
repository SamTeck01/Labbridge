# LabBridge: AWS Student Community Day Unilorin 2026 Pitch-A-Thon application pack

Copy and adapt these answers. Replace everything in [brackets] with your team's details.

## 1. Short answers

**Project name:** LabBridge

**One-line description (tagline):**
A 3D science lab in the browser where Unilorin students practise their real practicals before lab day, guided by an AI lab manager.

**Track or category:** Education / EdTech (pick the closest option on the form)

**Live demo link:** [your Vercel URL]

**Team name:** [Team name]

**Team members (3–5):** [Name: role, department, level, matric no., phone, email] ×3–5. Suggested roles:
- developer;
- science lead (a student who knows the practicals);
- design and pitch lead;
- research and outreach (surveys and lecturer contact).

## 2. Problem statement (≈120 words)

At the University of Ilorin, hundreds of 100- and 200-level students in the sciences, health sciences and engineering share a few overcrowded lab sessions. Groups are large, so most students only watch while one person handles the burette or the microscope. Reagents run out and glassware breaks. Many students walk into a marked practical having never practised the procedure, the readings or the safety steps. Pre-lab reading builds knowledge but not hands-on skill. The result is lost marks, wasted materials and unsafe habits. Students at secondary schools without labs face the same gap before they ever reach the university.

*(Strengthen this with your own survey numbers. See section 8.)*

## 3. Solution (≈150 words)

LabBridge is a 3D virtual science lab that runs in any browser on a phone or laptop, with no install or sign-up. Students walk up to Dr. Curie, an AI lab manager, choose a practical, and do it themselves at a realistic bench:
- fill and read a burette;
- focus a microscope from low to high power;
- wire a circuit and read the meters;
- run flame tests.

Every step explains *why*. Mistakes such as overshooting the endpoint or cracking a slide are shown with their consequence and how to recover. At the end the student gets an exam-style mark and feedback. Dr. Curie talks, points at the right apparatus, can demonstrate a step, and gives less help as the student improves. She also works offline on low data.

There are 9 practicals across biology, chemistry and physics.

## 4. How it uses AWS

- **Amazon Bedrock** powers Dr. Curie's conversations (Amazon Nova or Anthropic Claude models). It is already built into the app: set `AI_PROVIDER=bedrock`.
- **AWS Amplify Hosting** for the web app, close to Nigerian users through CloudFront.
- **Planned:** Amazon DynamoDB and Amazon Cognito for student accounts, progress and a lecturer dashboard showing who has practised; Amazon CloudWatch for monitoring.

## 5. What's already built (traction)

- Live web app with 9 practicals; works on phones.
- AI lab manager: voice, step guidance, mistake explanations, "show me" demonstrations, offline mode.
- Exam-style scoring with concordant titres, meter reading, Rf values and more.
- Tested with simulated student, teacher and phone users; 33 automated checks pass.

*Add here: how many students have tried it, and any lecturer feedback.*

## 6. Impact and who benefits

- **Students:** arrive at the lab prepared, make fewer costly mistakes and score better.
- **Departments:** less reagent wasted and fewer broken items; safer lab sessions.
- **Lecturers and technologists:** students who have already practised. Later, a dashboard of who practised.
- **Beyond Unilorin:** secondary schools with no labs (WAEC and NECO practicals).

## 7. Business model and sustainability

- Free for students.
- Department or school licences for the lecturer dashboard and assigned practicals.
- Sponsorship or grants from EdTech and STEM foundations.
- Low running cost: static hosting plus pay-per-use AI. Offline mode means most guidance costs nothing.

## 8. Quick evidence to gather today (20–50 Unilorin students, a 10-minute Google Form)

1. Department and level?
2. In your last practical, did you personally handle the main apparatus (burette, microscope, etc.)? Yes / No / Only watched.
3. Roughly how many students shared one set of apparatus?
4. How prepared did you feel before your last practical? (1–5)
5. Would you use a free app to practise a practical before lab day? (Yes / Maybe / No)

Put the headline numbers in the problem statement, e.g. "7 in 10 students surveyed only watched".

## 9. Pitch outline (5 minutes)

1. **Hook (30 s):** "Hands up if you personally titrated in your first chemistry practical." Then show your survey number.
2. **Problem (45 s):** overcrowded labs, students watching rather than doing, lost marks.
3. **Live demo (2 min):**
   - Walk up to Dr. Curie and choose Titration.
   - Fill the burette and read the meniscus.
   - Overshoot on purpose: Curie explains the consequence and how to recover.
   - Show the score.
4. **AWS and tech (30 s):** Bedrock for Curie, Amplify hosting, DynamoDB and Cognito next.
5. **Impact and plan (45 s):** a pilot with one department (CHM 101/102); the lecturer dashboard; schools.
6. **Ask (30 s):** what the prize or support funds: the pilot, the dashboard, more practicals.

Back-up: the 42-second ad video in case the Wi-Fi fails.

## 10. Checklist

- [ ] Team of 3–5 confirmed, with roles
- [ ] Register on the form: https://forms.gle/qgM4BinBsQi3NAwK6
- [ ] RSVP: https://trankets.com/invite/aws-student-community-day-2026
- [ ] Survey sent; numbers in the problem statement
- [ ] One lecturer or lab technologist has tried it (a quote)
- [ ] AWS account created; Bedrock model access enabled; demo run with `AI_PROVIDER=bedrock`
- [ ] Pitch deck (6–8 slides) and demo rehearsed on a phone hotspot

## 11. Switching Dr. Curie to Amazon Bedrock (about 10 minutes)

1. Create an AWS account. In the **Amazon Bedrock** console (region `us-east-1`), go to *Model access* and enable **Amazon Nova Lite** (or a Claude model).
2. In IAM, create a user with the `AmazonBedrockLimitedAccess` policy (or `bedrock:InvokeModel` only) and create an access key.
3. In Vercel, under Project → Settings → Environment Variables, add:
   - `AI_PROVIDER` = `bedrock`
   - `AWS_REGION` = `us-east-1`
   - `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` = the key from step 2
   - optionally `BEDROCK_MODEL_ID` (default `amazon.nova-lite-v1:0`)
4. Redeploy. Dr. Curie now answers through Bedrock. Remove `AI_PROVIDER` to go back to Gemini.

To also host on **AWS Amplify**:
1. In Amplify, create a new app and choose *Host web app*.
2. Connect the GitHub repo and pick the `main` branch. Amplify detects Next.js.
3. Add the same environment variables, then deploy.
