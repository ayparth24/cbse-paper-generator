<p align="center"><img src="icon-512.png" width="120" alt="Paper Generator logo"></p>

# CBSE Paper Generator

A practice question paper generator for CBSE Class 12 Physics, Chemistry and Maths. Pick a subject, pick the chapters, and it builds a paper on the CBSE pattern - with a timer, an answer key, and a print view. Everything runs on the phone, offline.

Live app: https://ayparth24.github.io/cbse-paper-generator/

![Paper Generator](cover.png)

## What is inside

- **Papers** - CBSE patterns per subject: Physics and Chemistry get a 70-mark paper (3 hours, 33 questions), half (35 marks) and quick (20 marks); Maths gets its own 80-mark paper (3 hours, 38 questions), half (40 marks) and quick (20 marks). Sections A to E follow the board split: 1-mark MCQs, 2, 3, 4-mark case-based and 5-mark questions.
- **Question bank** - 300 questions written for the Class 12 syllabus: all 14 Physics chapters (121), all 10 Chemistry chapters (87) and all 13 Maths chapters (92). Every question has an answer or a correct option, and a chapter tag.
- **Custom test** - pick the number of questions (10, 15, 20 or 30) and the mix (mixed, only 1-mark MCQs, 2 and 3-mark, or only 5-mark) and it builds a test from the bank, with the time set from the marks.
- **Practice sets** - a short set of 5, 10 or 15 questions from one chapter, kept apart from the papers.
- **Past papers** - a Class 10 / Class 12 switch. Links to the official CBSE previous-year paper pages, the official sample papers and marking schemes, the official syllabus and NCERT textbooks. See the honest note below.
- **Notes** - its own tab: every chapter with a NCERT link and a box for your own notes.
- **Request** - write what you need; it is saved in the app and one tap opens a GitHub issue so the request actually reaches the person running the repo.
- **Update check** - on launch the app asks GitHub for the latest release and offers a download when a newer version exists.

## What the past-paper section really covers

Only what CBSE publishes itself: Class 12 papers for 2023, 2024, 2025 and 2026 (all subjects) from the board's own previous-year page, the board's 2020 archive page, the official sample papers and marking schemes for 2026-27, the official syllabus, and NCERT textbooks. CBSE does not publish anything older than that in one place, and this app does not invent papers to fill the gap - a fake "CBSE 2012 paper" would be worse than no paper, because the pattern and marks split would be trusted.

## Run it

There is nothing to build:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Android app

Installable build: **[cbse-paper-generator-1.0.0.apk](https://github.com/ayparth24/cbse-paper-generator/releases/download/v1.0.0/cbse-paper-generator-1.0.0.apk)**

- Signed with the project's own permanent release key (`papergen`), so each new build installs straight over the previous one and keeps your data.
- Every push to `main` rebuilds and re-signs it: `.github/workflows/android.yml` copies the web files to `www/`, runs `npm install`, `npx cap add android`, `./gradlew assembleRelease`, decrypts `android-keystore.p12.enc` with the `KEYSTORE_PASSWORD` repository secret, signs with `apksigner` and attaches the APK to the release. Bump `APP_VERSION` and `RELEASE_TAG` in the workflow, `versionName` in the sed step, `package.json`, and `APP_VERSION` in `app.js` together when releasing.

## Your data

Papers, notes and requests are saved in the browser's `localStorage` on the device. No accounts, no server. The only network calls are the links you tap and the optional update check.

## License

MIT
