# Pitch-a-thon form: answers to copy

AWS SBG UNILORIN Community Day Pitch-A-Thon 2026. Fill every [bracket] before submitting.

**Email:** [PM's or team lead's email]

**Project Name:** LabBridge

**Team Name:** LabBridge

**Team Lead's Name:** [Team lead's full name]

**Name and Roles of team members:**
- [Full name]: Developer
- [Full name]: Cloud Engineer
- [Full name]: Product Manager
- [Full name]: [optional extra role, e.g. Science Lead / Research]

**Which domain does your project cover:** Education and EdTech

**What problem does your solution solve?**
> At the University of Ilorin and in many Nigerian schools, science students get very little hands-on lab time. Sessions are overcrowded, one set of apparatus is shared by a large group, reagents run out and glassware breaks, so most students watch instead of doing. They walk into marked practicals without ever having handled a burette, focused a microscope or wired a circuit, which costs marks and leads to unsafe habits. Students in schools with no lab at all face the same gap before WAEC/NECO practicals.
>
> LabBridge is a 3D virtual science lab in the browser where students practise 9 real practicals across biology, chemistry and physics before lab day. They do every step themselves, see what each mistake does to their result, and get an exam-style mark. Dr. Curie, an AI lab manager, guides them, explains why each step matters, can demonstrate a step, and gives less help as they improve. It works on cheap phones and keeps helping offline.

**Live MVP url and GitHub repo, separately:**
> Live MVP: [AWS Amplify link, e.g. https://main.xxxx.amplifyapp.com; the developer sends this once the AWS deployment is live]
> GitHub: https://github.com/SamTeck01/Labbridge

**AWS Service or services being used:**
> AWS Amplify Hosting (with Amazon CloudFront), Amazon Bedrock (Amazon Nova Lite), AWS IAM, AWS Budgets. Planned: Amazon Cognito, Amazon DynamoDB, Amazon CloudWatch.

**AWS deployment description:**
> LabBridge is a Next.js app deployed on AWS Amplify Hosting in us-east-1. It is connected to our GitHub main branch, so every push builds and deploys automatically. Amplify serves the pages and the 3D models through Amazon CloudFront, and runs our server-side API route on Amplify's managed compute.
>
> Dr. Curie, our AI lab manager, calls Amazon Bedrock (Amazon Nova Lite) through the Converse API to tutor students and give feedback. The API route applies rate limiting and input-size limits. Bedrock is accessed through a least-privilege IAM role that can only invoke the Nova Lite model, and no keys are stored in code. If the AI is unreachable, Dr. Curie falls back to an on-device offline mode, so students on poor networks can still practise. AWS Budgets sends an email alert before any cost occurs.
>
> The 3D lab runs in the student's browser, so the app scales with CloudFront and stays cheap to run. Next, we will add Amazon Cognito for student and lecturer sign-in, and Amazon DynamoDB to store progress for a lecturer dashboard.

**A picture of the deployed Architecture:** upload `aws-architecture.png` (attached).

**Terms checkboxes:** tick all five, but only after the AWS live link works.

**Ticket:** register at https://trankets.com/invite/aws-student-community-day-2026, then upload the ticket image from the confirmation email.

## Before submitting
- [ ] Team names filled in (Developer, Cloud Engineer and Product Manager are all required)
- [ ] The AWS live link opens the lab (not the Vercel link)
- [ ] The GitHub repo is public (or the judges can access it)
- [ ] The ticket screenshot is ready
