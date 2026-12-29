# Start here: explore my GitHub

[Profile](README.md) · [Résumé](Ayaan-Hasan-Resume.pdf) · [All public repositories](https://github.com/syedayaan110?tab=repositories)

Welcome! I'm Ayaan Hasan, a computer science undergraduate interested in Python, personal assistants and machine learning. This guide is for visitors who are completely new to GitHub or to the projects.

## 1. What is GitHub?

GitHub is a website where developers keep code, documentation and a record of changes. A repository (repo) is a project's folder. You can browse public files without installing anything or signing in.

| GitHub term | What it means |
| --- | --- |
| README | The project's introduction, instructions and links. |
| Code | The actual files and folders. |
| Commit | A saved change to the project. |
| Branch | A separate version of the files. Start with the default branch, main. |
| Releases | Downloadable versions or preview builds, if published. |
| Issues | Public discussions about bugs or ideas. |
| Pull requests | Proposed changes; open ones may not be part of main yet. |
| Actions | Automated workflows, including tests and profile-statistics generation. |
| Star | A bookmark-like signal of interest, not a rating or proof of quality. |

## 2. Choose a repository

| Repository | In everyday language | Best first step |
| --- | --- | --- |
| [OPTIMUS](https://optimus-chat.vercel.app) | Look up sources, chat, plan a week and track reminders. | [Web walkthrough](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/BEGINNER_GUIDE.md#6-chat-32) · [Source code](https://github.com/syedayaan110/OPTIMUS) |
| [RailAI Sentinel X](https://github.com/syedayaan110/RailAI-Sentinel-X) | A passenger app for following Indian trains, checking delays and estimating the next arrival. | [Beginner guide](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BEGINNER_GUIDE.md) |
| [syedayaan110](https://github.com/syedayaan110/syedayaan110) | This portfolio, visual assets, links and automated activity reports. | [Explore the profile repository](#6-explore-this-profile-repository) |

ULTRA MAGNUS is an early research concept. The two working demos are OPTIMUS and RailAI.

## 3. Visit in five minutes (no installation)

1. The [OPTIMUS](https://optimus-chat.vercel.app) link opens the app. For a tour of the code, open the [OPTIMUS repository](https://github.com/syedayaan110/OPTIMUS) or the RailAI repository above.
2. Scroll to the README and read what the project does and does not do.
3. Open the linked beginner guide.
4. Open [OPTIMUS](https://optimus-chat.vercel.app) and ask “What is the latest Node.js version?” Choose **Search** and open a numbered source. Open the [RailAI passenger tracker](https://railai-sentinel-x.vercel.app/) to follow the example below.
5. Open Actions to inspect recent test results. Click a run, then a job to see details. A green check means those checks succeeded, not that every possible feature was tested.

The release lookup works without a model or account. When **Shared AI** appears, visitors can also ask open-ended questions using the host’s quota. Otherwise choose **In browser** on a compatible device or connect a personal model in Settings. Keep credentials out of messages and public issues.

### Follow your first train

1. Start with the trip marked **Sample data**. Find **Gwalior Jn** on the station list. The train is due at **09:08** and expected at **09:20**. That makes the estimate 12 minutes late.
2. Select **History**, enter **12002** and press **Load history**. Choose **LAR · Lalitpur** and **30 days**. The 29 reports up to 1 September 2026 show a median delay of **17 minutes**. That’s the middle value when you sort the delays.
3. To look up a train for your journey, search by train number. For an overnight service, use the date the train left its first station. Check the report time and confirm any travel changes with the railway.

The [illustrated guide](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BEGINNER_GUIDE.md) explains each screen. The website works on a phone. An optional [Android 11+ preview](https://github.com/syedayaan110/RailAI-Sentinel-X/releases/tag/v7.0.0) adds a native ride screen. You can skip location access unless you want to measure movement.

## 4. Download and run code

**Want to use OPTIMUS offline?** Install a preview from GitHub Releases. Choose [Windows 3.2](https://github.com/syedayaan110/OPTIMUS/releases/tag/windows-v3.2.0-preview1) (Mini or 4B) or [Android 3.2](https://github.com/syedayaan110/OPTIMUS/releases/tag/android-v3.2.0-preview1) (4B). These installers include the model. You can skip the coding steps below. If you’re upgrading, back up your encrypted notebook first. Follow the instructions for your device.

[Windows guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/WINDOWS_APP.md) · [Android guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/ANDROID_APP.md)

**Want to change the code?** Select the project and runtime in the table below.

1. Install Node.js for the OPTIMUS web app or the specified Python version for the other examples. Git is optional.
2. On a repository page, use the green **Code** button, then **Download ZIP** (or use git clone from the guide).
3. Extract the ZIP to a normal project folder.
4. Open a terminal in the extracted folder. Find the file named README.md to confirm you are in the right place.
5. Follow the launcher or Python environment instructions for the project you chose.
6. Run the sample and compare your results with the expected output.
7. If something fails, use the troubleshooting section. Keep any private data outside public repositories.

| Project | Recommended starting environment | First local exercise |
| --- | --- | --- |
| OPTIMUS | Node.js 22+ for the web app or Python 3.11 for the command assistant | [Start the chat launcher](https://github.com/syedayaan110/OPTIMUS/blob/main/web/README.md#start-on-windows) or [run the disposable notebook demo](https://github.com/syedayaan110/OPTIMUS#try-a-failed-transaction) |
| RailAI | Python 3.12, Windows/macOS/Linux | Start the server and repeat the 12002 history lookup |

## 5. Read the code without getting lost

Don't start by reading every file. Start with an input and follow it through the program.

- Follow a question from the [OPTIMUS chat window](https://github.com/syedayaan110/OPTIMUS/blob/main/web/public/app.js) to the [request router](https://github.com/syedayaan110/OPTIMUS/blob/main/web/public/intelligence.js). An approved search goes to the [research endpoint](https://github.com/syedayaan110/OPTIMUS/blob/main/web/api/research.js). Shared chat uses the [server’s model settings](https://github.com/syedayaan110/OPTIMUS/blob/main/web/shared.js). For the separate Python notebook, start with the [transaction demo](https://github.com/syedayaan110/OPTIMUS/blob/main/scripts/demo.py).
- Follow a RailAI search from the [browser](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/public/tracker/tracker.js) through the [API](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/app.py) to the [RailRadar adapter](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/src/sentinelx/live.py). See the [passenger model](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/src/sentinelx/passenger.py) for the separate forecast.

The project guides explain each step, show examples and link to test cases. See [portfolio reviewer guide](PORTFOLIO.md) for a side-by-side technical review and [engineering log](ENGINEERING_LOG.md) for decisions and unfinished work.

## 6. Explore this profile repository

This repository displays my public portfolio rather than running an assistant or railway model.

| File or folder | What you will find |
| --- | --- |
| [README.md](README.md) | Main profile, project summaries and navigation |
| [PORTFOLIO.md](PORTFOLIO.md) | Technical review links for both projects |
| [ENGINEERING_LOG.md](ENGINEERING_LOG.md) | Experiments, observations and development context |
| [Résumé](Ayaan-Hasan-Resume.pdf) | Public résumé |
| [assets/](assets/) | Banners, identity card, artwork and contribution graphics |
| [assets index](assets/README.md) | Explanation of active and archived images |
| [scripts/portfolio_stats.py](scripts/portfolio_stats.py) | Generates GitHub statistics |
| [scripts/contribution_city.py](scripts/contribution_city.py) | Builds the calendar visualization |
| [scripts/contribution_map_3d.py](scripts/contribution_map_3d.py) | Creates the isometric view |
| [activity workflow](.github/workflows/contribution-city.yml) | Daily automated refresh |
| [earlier profile](README-previous.md) | Archived profile content |

### Understand the activity graphics

Contributions and streaks are based on GitHub calendar data available to the generator. The 3D map uses one tile per date, with colors and square-root-scaled height indicating activity. Language percentages measure repository code bytes, not my skill level. Stars show interest, not external validation. [View the generator runs](https://github.com/syedayaan110/syedayaan110/actions/workflows/contribution-city.yml).

The Dragon Ball-inspired artwork is an unofficial fan theme. The identity card uses a public portrait, not an official university ID.

## 7. Review the evidence and limitations

- [Review the OPTIMUS checks](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/INTELLIGENCE.md#release-checks). Live lookups tested public sources. Two independent browser profiles tested shared chat with a simulated provider. Physical Windows and Android trials remain open.
- Compare the [RailAI historical results](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BENCHMARKS.md) with the [model in the app](https://railai-sentinel-x.vercel.app/api/v7/model). The 92 selected services cannot establish performance across India. Live reports depend on the provider. Temporary storage can lose corrections learned from later arrivals. The [older lab](https://railai-sentinel-x.vercel.app/lab) uses simulated journeys.
- Both projects use AI coding assistance. RailAI was a team project, with my role during the internal hackathon involving coordination and communication. See the project credits and [review guide](PORTFOLIO.md).

## 8. Give feedback or contact me

Open the relevant repository's Issues tab. Explain what you tried, your environment, expected behavior and what happened. Avoid personal records, private datasets and credentials. Read existing contribution guidelines and license terms before reusing code.

For internship or collaboration enquiries, use [LinkedIn](https://www.linkedin.com/in/syed-ayaan-a8a918418/) or review my [résumé](Ayaan-Hasan-Resume.pdf).
