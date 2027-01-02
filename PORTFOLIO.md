# Portfolio reviewer guide

[Profile](README.md) · [Résumé](Ayaan-Hasan-Resume.pdf) · [Engineering log](ENGINEERING_LOG.md)

**New to GitHub or programming?** [Start with the visitor guide](START_HERE.md).

## Projects

| | [OPTIMUS](https://optimus-chat.vercel.app) | RailAI Sentinel X |
| --- | --- | --- |
| Scope | Web research with citations, shared or local chat, goal check-ins and a transactional Python notebook | Indian train tracking, station history and next-stop forecasts |
| Source | [Repository](https://github.com/syedayaan110/OPTIMUS) | [Repository](https://github.com/syedayaan110/RailAI-Sentinel-X) |
| Beginner tutorial | [Chat walkthrough](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/BEGINNER_GUIDE.md#6-chat-32) | [RailAI](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BEGINNER_GUIDE.md) |
| Setup | [Shared AI](https://github.com/syedayaan110/OPTIMUS/blob/main/web/README.md#enable-shared-chat-for-all-visitors) · [Windows quickstart](https://github.com/syedayaan110/OPTIMUS#quick-start-on-windows) | [Quickstart](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/QUICKSTART.md) |
| Design | [Architecture](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/architecture.md) | [Architecture](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/ARCHITECTURE.md) |
| Evaluation | [3.2 test results](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/INTELLIGENCE.md#release-checks) · [Reviewer guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/reviewer-guide.md) | [Benchmarks](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BENCHMARKS.md) |
| Limitations | [Threat model](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/threat-model.md) | [Model card](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/MODEL_CARD.md) |
| Downloads | [Windows 3.2](https://github.com/syedayaan110/OPTIMUS/releases/tag/windows-v3.2.0-preview1) · [Android 3.2](https://github.com/syedayaan110/OPTIMUS/releases/tag/android-v3.2.0-preview1) | [Android preview](https://github.com/syedayaan110/RailAI-Sentinel-X/releases/tag/v7.0.1-preview1) |
| CI | [Runs](https://github.com/syedayaan110/OPTIMUS/actions/workflows/ci.yml) | [Runs](https://github.com/syedayaan110/RailAI-Sentinel-X/actions/workflows/ci.yml) |

## Review in five minutes

1. Open either project's README and read its scope and limitations.
2. Review its test workflow and architecture.
3. In [OPTIMUS](https://optimus-chat.vercel.app), ask for the latest Node.js version and check the linked sources. The [Python demo](https://github.com/syedayaan110/OPTIMUS#try-a-failed-transaction) tests rollback separately. For RailAI, [check a sample trip and a forecast](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/REVIEWER_GUIDE.md).
4. Read the engineering log for decisions and unresolved work.

## OPTIMUS 3.2

[Windows guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/WINDOWS_APP.md) · [Android guide](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/ANDROID_APP.md) · [Packaged workspace source](https://github.com/syedayaan110/OPTIMUS/tree/2f5fb7b38a554d1eb601680cf0745a897d97f55f/app/workspace)

For a quick comparison, open a fresh workspace, choose **On device** and ask for a short study plan while offline. Reconnect, ask for the latest Node.js version, review the query and open a numbered source. Search works independently of shared chat. **Shared AI** only appears when the host has configured a provider. Keep private material in the encrypted notebook. Workspace history is stored separately.

The [Windows runner](https://github.com/syedayaan110/OPTIMUS/actions/runs/52468653161) and [Android emulator](https://github.com/syedayaan110/OPTIMUS/actions/runs/52468653123) exercised local answers, cancellation and search. Physical laptop and phone testing remains open.

## RailAI Sentinel X 7.0.1

[Try the web app](https://railai-sentinel-x.vercel.app/) · [Download the Android preview](https://github.com/syedayaan110/RailAI-Sentinel-X/releases/tag/v7.0.1-preview1) · [Rebuild the model](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/DATASETS.md)

A passenger can check the last reported station, look up the typical delay there and see a separate forecast after the train departs. The web app labels sample and saved trips. Live results depend on RailRadar’s shared quota and the availability of the tracking service.

[Play the sample](https://railai-sentinel-x.vercel.app/#board) with **Lalitpur Jn** selected under **My stop**. Step through the ten stops, compare past arrivals and try a route search like **NDLS to BPL**. [Desktop](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/assets/passenger.jpg) · [Mobile](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/assets/phone.jpg)

The model learned from earlier journeys and was tested on 185,240 legs from 2026. Carrying the delay forward gave a mean absolute error of 9.32 minutes. LightGBM reduced it to 6.68 minutes. These figures describe selected historical services. The [research lab](https://railai-sentinel-x.vercel.app/lab) keeps the earlier simulations separate. Physical Android testing is still pending.

## Credits

**OPTIMUS** is my personal project. I chose the first use cases from my own routine, including planning revision, keeping notes and tracking small expenses.

**RailAI** started as a team project for our internal Smart India Hackathon 2026 round. I led the team and coordinated tasks and communication. The [data credits](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/training/NOTICE.md) explain where the train histories come from.

## Portfolio maintenance

- [Profile metadata configuration](PORTFOLIO_METADATA.md)
- [Artwork and assets](assets/README.md)
- [Previous profile](README-previous.md)
