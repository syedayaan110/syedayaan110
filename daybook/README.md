# Daybook · Exam planner

A public, browser-local exam planner. A new visitor supplies three things — any exam name, an exam date and a syllabus. The directory offers 292 searchable Indian exam labels, with free entry for other names. Labels are suggestions only. They do not imply a current admission cycle or provide an official syllabus.

[Open Daybook](https://daybook-exam-planner.vercel.app/) · [Practice library](https://daybook-exam-planner.vercel.app/#practice) · [Provider proposals](https://daybook-exam-planner.snugmill256.chatgpt.site/partners.html)

## Daily dashboard

[Explore the temporary demo](https://daybook-exam-planner.vercel.app/#demo) to try the tools without saving sample data. Exit the demo to return to your own planner. The appearance setting belongs to your browser.

- **First week preview** updates as you edit the date, syllabus and study preferences. Large outlines with at least 500 topics or dates more than 740 days away get a lighter estimate. The complete roadmap is calculated on submission.
- **Planner** combines commitments, completed work and upcoming study sessions in chronological order. The active exam controls new tasks, notes and exam-specific views. Changing exam does not hide other commitments.
- **Adjust day** previews moved sessions and remaining backlog across exams. Override exam minutes, change the schedule or limit work to the time left today. Apply to up to 366 days. Reset a date to restore its normal budget. Existing events take priority. The preview counts required sessions that change dates, excluding optional practice.
- **Tools** manages weekly blocks, a campus template, attendance, assignments, notes, reminders, reviews and multiple deadlines. The optional campus preset reserves one hour each for coding and semester revision alongside the exam budget. Its hours and 20 introductory Python lessons are editable. A study goal advances by completed days. Classes can be skipped on holidays. Overlapping commitments pause unfinished goals.
- **Assignments** use one uninterrupted block between the start and due date. Unplaced assignments appear in the backlog. Dates must precede the exam.
- **Attendance** uses opening counts plus explicit daily logs. Logging the same course and date replaces that day's counts. Targets are user-defined, not an interpretation of campus policy. Download the register as CSV.
- **Notebook** can convert a saved note or mock correction into a question and answer. Review intervals are 1, 3, 7, 14, 30 and 60 days with a one-day retry after a miss. The queue is separate from the time budget.
- **Progress** shows the last 84 days of activity, streaks, test trends and an optional percentage target. Completed minutes reflect checked sessions and logged recurring goals.
- **Settings** offers System, Light, Dark and AMOLED. Daily browser reminders work while the app is open. Export a calendar file for reminders from a calendar app. Plans remain local. JSON backups carry the new fields, and prior public Daybook v1 backups remain supported.

## Practice

The practice library includes seven official resources for mock tests and previous papers. It suggests matches by exam name and supports full-library search. Students with a plan can add a timed paper to a study day, log a score, check their own recall and turn missed topics into a revision task. Official links are independent references. They do not represent commercial partnerships.

Read [PARTNERS.md](PARTNERS.md) for collaboration formats and campaign configuration. There are no paid listings in the initial release.

## Deploy

Run all commands inside the **daybook** folder. Use Node 22 or later. Run `node tests.cjs`, `node practice-tests.cjs` and `node studio-tests.cjs`. There is no package installation.

- **Vercel community build.** Set the project root to the daybook directory. The included vercel.json builds with `node build-free.cjs` into **public**. The build recreates this generated folder with free planner features, no partnership page and no paid offers. To inspect the community build locally run `python3 -m http.server 8080 --directory public`.
- **Partnership edition.** Point an eligible static host at **dist**. The current proposal link uses the maintainer’s public LinkedIn profile. Change it and the contact name in dist/partners.html if you fork the site. Use the provided configuration only for campaigns you have permission to promote.
- These two public deployments are separate snapshots. Updating this GitHub branch alone will not change either live site. Build and publish the desired edition when changes are ready. Each domain has its own browser storage. Use Settings and a JSON backup to move between them.

## Static hosting notes

Serve the contents of **dist** at the root of an HTTPS static website with no build command. Include the readers subdirectory. Serve .mjs and .js as JavaScript, .wasm as application/wasm and .traineddata as binary data. For local development run `python3 -m http.server 8080 --directory dist` from this folder and open http://localhost:8080. File extraction needs a modern browser with workers, dynamic module imports, WebAssembly and DecompressionStream. No API key or server database is required. Use a new cache name in dist/sw.js after changing assets.

Run `node tests.cjs` in this folder with a recent Node.js version. The suite checks the directory, parses sample outlines, exercises shared time, checks deadlines and verifies that generated topics come from the supplied syllabus.

## Use

1. Enter any name or select a suggestion. Choose a future exam date. Upload a syllabus or switch to Paste text. Select Generate roadmap.
2. Confirm the extracted topics before generating, especially for tables, multiple columns, scans and unusual layouts. Edit the text freely. Supported inputs include PDF, DOCX, UTF-8 text, Markdown, CSV, JPG, PNG and WebP. Use a syllabus-only extract of up to 20 MB. PDFs may have up to 120 pages including up to 20 scanned pages. Image recognition is English only. Paste other scripts as text. Embedded pictures in DOCX files are ignored. Import supports up to 1,200 topics in 180 groups.
3. For reliable parsing, use one line per subject such as `History | Early civilisations | Trade`, a heading with bullets, or a CSV with Subject and Topic columns.
4. The default week allows 150 minutes on weekdays and 300 on weekends. Automatic scheduling aims for up to two passes, adjusts the duration for the available time and reserves up to five clear days. Spare days can include short practice using previously introduced topics. Use Study preferences to override these defaults.
5. Explore the roadmap in 14-day sections including rest days and exam day. Click a date for the daily view and a topic for study steps. Use Syllabus to edit subjects and topics. Use the session menu to edit, move or remove a single task. Edit exam changes dates, passes, the buffer or extra practice.
6. All exams share available minutes. Change weekly hours or reserve time for classes, holidays, travel and emergencies. Mark finished work to keep it complete on recalculation. Dated tasks may use the exam buffer. Check Backlog for sessions that cannot fit in uninterrupted time before their deadlines. Repeated practice is regenerated on spare days.
7. Print the schedule or export a calendar snapshot. Reimport after making changes. Calendar notifications depend on the receiving app.
8. Files are parsed in the browser. Each browser profile saves its own plans, including extracted topics, in localStorage. Export a JSON backup in Settings before clearing storage or moving to another device. Import replaces that browser's plans. Anyone using the same profile can view its plans.

## Implementation

- dist/exams.js contains the searchable directory.
- dist/builder.js, dist/models.js and dist/syllabus.js implement setup, input parsing and the workload estimate.
- dist/engine.js assigns sessions to available time. The scheduler uses rules and information supplied by the student.
- dist/app.js implements the daily planner, editing, progress, mock logs, calendar and backup tools.
- dist/app.css, mark.svg and ridge.svg provide the interface and illustration.
- dist/readers contains Mozilla PDF.js, Tesseract.js, Tesseract.js Core and English tessdata_fast. License notices accompany the local assets. The document reader files load on demand. The original uploaded file is never needed on a server.
- DM Sans is distributed under the included SIL Open Font License.
