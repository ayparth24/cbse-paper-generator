# CBSE Paper Generator

A practice question paper generator for CBSE Class 12 Physics and Chemistry. Pick a subject, pick the chapters, and it builds a paper on the CBSE pattern - with a timer, an answer key, and a print view. Everything runs on the phone, offline.

Live app: https://ayparth24.github.io/cbse-paper-generator/

## What is inside

- **Papers** - three CBSE patterns: full paper (70 marks, 3 hours, 33 questions), half paper (35 marks, 90 minutes) and a quick test (20 marks, 30 minutes). Sections A to E follow the board split: 1-mark MCQs, 2, 3, 4-mark case-based and 5-mark questions.
- **Question bank** - 208 questions written for the Class 12 syllabus: all 14 Physics chapters (121 questions) and all 10 Chemistry chapters (87). Every question has an answer or a correct option, and a chapter tag.
- **Practice sets** - a short set of 5, 10 or 15 questions from one chapter, kept apart from the papers.
- **Past papers** - links to the official CBSE previous-year paper pages, the official sample papers and marking schemes, the official syllabus and NCERT textbooks, plus the Physics Wallah PYQ page. See the honest note below.
- **Notes** - its own tab: every chapter with a NCERT link and a box for your own notes.
- **Request** - write what you need; it is saved in the app and one tap opens a GitHub issue so the request actually reaches the person running the repo.
- **Update check** - on launch the app asks GitHub for the latest release and offers a download when a newer version exists.

## What the past-paper section really covers

CBSE's own site carries Class 12 papers for 2023, 2024, 2025 and 2026 only (all subjects), plus one 2020 archive page. The Physics Wallah page claims 2016 to 2026; checking the files showed the 2016-2021 PDFs all return 403 and only 2022-2026 open. Those PDFs are PW's own re-typeset question compilations, not original scans, and at least one file filed under 2026 is actually a 2025 set. No 20-year archive exists in one official place, and this app does not invent papers to fill the gap.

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
