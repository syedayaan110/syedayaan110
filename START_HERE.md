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
| [OPTIMUS](https://github.com/syedayaan110/OPTIMUS) | A personal assistant for tasks, notes, expenses and optional chat. | [Beginner guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/BEGINNER_GUIDE.md) |
| [RailAI Sentinel X](https://github.com/syedayaan110/RailAI-Sentinel-X) | A research experiment estimating train delays from simulated journeys. | [Beginner guide](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BEGINNER_GUIDE.md) |
| [syedayaan110](https://github.com/syedayaan110/syedayaan110) | This portfolio, visual assets, links and automated activity reports. | [Explore the profile repository](#6-explore-this-profile-repository) |

AURA is an early research interest, not an available public project in this index.

## 3. Visit in five minutes (no installation)

1. Open either project's repository from the table above.
2. Scroll to the README and read what the project does and does not do.
3. Open the linked beginner guide.
4. Try a browser demo if available. OPTIMUS has a [historical notebook demo](https://optimus-ayaan.vercel.app/) and a separate [Chat 2.0 interface](https://optimus-chat.vercel.app). RailAI has a [research demo](https://railai-sentinel-x.vercel.app). Hosted demos may differ from the current source.
5. Open Actions to inspect recent test results. Click a run, then a job to see details. A green check means those checks succeeded, not that every possible feature was tested.

No API key, camera permission or real personal data is necessary for the basic walkthroughs. Use fictional inputs; never post credentials in public issues.

## 4. Download and run code

If you want to run a project locally, open its beginner guide first. The projects require different Python versions.

1. Install the Python version listed in the guide and optionally Git.
2. On a repository page, use the green **Code** button, then **Download ZIP** (or use git clone from the guide).
3. Extract the ZIP to a normal project folder.
4. Open a terminal in the extracted folder. Find the file named README.md to confirm you are in the right place.
5. Follow the virtual-environment and installation commands in the relevant guide.
6. Run the sample and compare your results with the expected output.
7. If something fails, use the troubleshooting section. Keep any private data outside public repositories.

| Project | Recommended starting environment | First local exercise |
| --- | --- | --- |
| OPTIMUS | Python 3.11, Windows PowerShell (portable tests also documented) | Run the disposable task/expense/undo demo |
| RailAI | Python 3.12, Windows/macOS/Linux | Start local server and submit a fictional journey |

## 5. Read the code without getting lost

Don't start by reading every file. Start with an input and follow it through the program.

- OPTIMUS: [command entry](https://github.com/syedayaan110/OPTIMUS/blob/main/optimus/__main__.py) → [demo](https://github.com/syedayaan110/OPTIMUS/blob/main/scripts/demo.py) → [core execution](https://github.com/syedayaan110/OPTIMUS/blob/main/optimus/core.py) → [storage](https://github.com/syedayaan110/OPTIMUS/blob/main/optimus/store.py).
- RailAI: [browser interface](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/public/index.html) → [API](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/app.py) → [prediction service](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/src/sentinelx/service.py) → [delay model](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/src/sentinelx/delay_model.py).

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

- OPTIMUS: test the reversible command workflow. Real Android and Windows device validation is not fully established; conversational output is not verified autonomous execution.
- RailAI: inspect the simulated benchmark and model status. The results do not establish performance on real railway operations, and the camera demo is not safety-rated.
- Both projects use AI coding assistance. RailAI was a team project, with my role during the internal hackathon involving coordination and communication. See the project credits and [review guide](PORTFOLIO.md).

## 8. Give feedback or contact me

Open the relevant repository's Issues tab. Explain what you tried, your environment, expected behavior and what happened. Avoid personal records, private datasets and credentials. Read existing contribution guidelines and license terms before reusing code.

For internship or collaboration enquiries, use [LinkedIn](https://www.linkedin.com/in/syed-ayaan-a8a918418/) or review my [résumé](Ayaan-Hasan-Resume.pdf).
