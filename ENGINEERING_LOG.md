# Engineering log

[Back to the profile](README.md) · [RailAI Sentinel X](https://github.com/syedayaan110/RailAI-Sentinel-X) · [OPTIMUS](https://optimus-chat.vercel.app)

## 29 December 2026 · Testing the installed apps

The OPTIMUS 3.2 previews bundle a model for offline chat. Windows offers a smaller Mini download, while the Windows 4B and Android builds use Qwen3-4B. The Windows runner tested installation through uninstall. The Android 12 emulator produced an offline answer and stopped a running request. These tests still leave performance on a physical phone and a low-memory laptop open.

[Windows run](https://github.com/syedayaan110/OPTIMUS/actions/runs/52468653161) · [Android run](https://github.com/syedayaan110/OPTIMUS/actions/runs/52468653123) · [Notebook transfer checks](https://github.com/syedayaan110/OPTIMUS/actions/runs/52468653138)

The [web suite](https://github.com/syedayaan110/OPTIMUS/actions/runs/52516807959) passed 89 tests, including three checks for the offline interface, request handling and the browser guide link. The public site now links to the browser guide on the default branch. Its shared model was disabled at the time of the check. Search and offline replies can work independently. [How to verify a shared provider](https://github.com/syedayaan110/OPTIMUS/blob/main/web/README.md#enable-shared-chat-for-all-visitors)

On RailAI, the website and [GitHub release](https://github.com/syedayaan110/RailAI-Sentinel-X/releases/tag/v7.0.0) served the same Android package. The [Lalitpur archive](https://railai-sentinel-x.vercel.app/api/v7/history?train=12002&station=LAR) matched the guide’s 29 reports and 17-minute median. The [RailAI checks](https://github.com/syedayaan110/RailAI-Sentinel-X/actions/runs/52516269764) now verify the package checksum and the example without using a live RailRadar request.

## 28 December 2026 · OPTIMUS 3.2

**How can visitors try the same model without sharing a key or a chat history?** I moved the shared provider choice to the server. Visitors can send a question, but they cannot change the model or destination for the host’s key. Each browser profile keeps its own history. A visitor can also choose an on-device model or connect a personal provider.

I checked the experience in two separate browser profiles with a simulated provider. Both received replies, and their histories stayed separate. The web suite passed 86 tests. Seven live research checks also passed, including a question designed to return no evidence. The public site had no shared key configured during those checks, so live shared inference still needs a provider test.

Shared calls use the host’s quota. Local request counters can reset on restart or multiply across instances. The app supports an optional shared counter store, and the host should set a spending limit with the provider.

[Open OPTIMUS](https://optimus-chat.vercel.app) · [Implementation](https://github.com/syedayaan110/OPTIMUS/tree/f8f1e38d24d1e3ff7cb107496f49ecff0758ee5d/web) · [CI run](https://github.com/syedayaan110/OPTIMUS/actions/runs/52309852685) · [Reproduce the checks](https://github.com/syedayaan110/OPTIMUS/blob/main/web/README.md#verification)

## 21 December 2026 · RailAI passenger tracker

**If a train leaves late, how much of that delay will it carry to the next station?** RailAI 7 uses the departure report and scheduled journey details to estimate how the delay will change. The app shows the provider’s report and the model’s estimate separately.

The training pipeline checked 2,361,646 records from 92 selected services. It retained 1,109,088 eligible legs for development and evaluation. On 185,240 later legs reserved for testing, carrying the departure delay forward missed by 9.32 minutes on average. The deployed LightGBM model missed by 6.68 minutes. XGBoost reached 6.49 minutes in an offline experiment. The app uses a compact model chosen on validation data.

Local checks passed for 59 Python tests and 8 JavaScript tests. The Android package passed signature and alignment checks. GPS, cellular readings and battery use still need testing on a real journey. The public deployment shares a free provider quota and has temporary storage for learning from later reports.

[Try a train](https://railai-sentinel-x.vercel.app/) · [Release and Android preview](https://github.com/syedayaan110/RailAI-Sentinel-X/releases/tag/v7.0.0) · [Archive and exclusions](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/DATASETS.md) · [Results](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BENCHMARKS.md) · [Review guide](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/REVIEWER_GUIDE.md)

## 13 December 2026 · Fitting Qwen3-4B on a modest computer

I wanted to know whether using a larger model would make OPTIMUS more useful. On five short numeric questions, the earlier 0.5B model matched three answers exactly and the 4B model matched all five. The smaller model was faster. I kept the rule engine for tasks and spending, so recording a cup of tea never has to wait for a language model.

On the same five prompts, switching off weight repacking in llama.cpp brought the largest sampled 4B process memory reading from **4,746 to 3,077 MiB**. The tradeoff showed up in a separate Thinking example, which took 134 seconds to deliver the first visible output. This was a Linux CPU experiment. My Windows laptop and Android device still need a field trial.

[Setup](https://github.com/syedayaan110/OPTIMUS/blob/next/local-intelligence/docs/next/PROJECT_OVERVIEW.md) · [Measurements](https://github.com/syedayaan110/OPTIMUS/blob/next/local-intelligence/docs/next/PERFORMANCE_REPORT.md) · [Reproduce the results](https://github.com/syedayaan110/OPTIMUS/blob/next/local-intelligence/docs/next/TEST_REPORT.md) · [Review the branch](https://github.com/syedayaan110/OPTIMUS/pull/4)

## 13 December 2026 · Opening OPTIMUS for testing

I wanted someone to try OPTIMUS before deciding whether it was worth installing. [The public notebook](https://optimus-ayaan.vercel.app/) uses the Windows notebook’s command engine and intent classifier. Its sample entries disappear on refresh. I keep that environment separate from persistent records and device control.

**What passed.** Chromium ran the same scenario at widths of 360, 390, 820 and 1,344 pixels. It checked the plan before saving, the running total, undo, a refused batch, note lookup and reset. I also rechecked the seven-category classifier on 8,853 held-out English, Hindi and Urdu requests. Java and JavaScript each got 7,903 right, with no disagreement between them. The 89.27% result is about text classification alone.

**Where I still need evidence.** The Android emulator timed out during a full chat test. Getting two tokens from a separate arithmetic probe took about a minute. I want to measure load time and time to first useful answer separately on real hardware before recommending an install.

[Browser test code](https://github.com/syedayaan110/OPTIMUS/blob/1fb165c2b2ce718ae0a60b563b84d1eddc7f04e5/demo/test_public.py) · [Device results](https://github.com/syedayaan110/OPTIMUS/blob/1fb165c2b2ce718ae0a60b563b84d1eddc7f04e5/app/VERIFICATION.md) · [Tell me what happened](https://github.com/syedayaan110/OPTIMUS/issues/2)

## 13 December 2026 · RailAI simulation lab

**Can a simple model predict the delay just as well?** The comparison fits three predictors on the same 3,120 simulated journeys per run. It reserves 1,300 rows for interval calibration and 780 for evaluation.

| Across five seeds | Result |
|---|---:|
| Training median, mean absolute error | 9.60 min |
| Linear regression, mean absolute error | 4.29 min |
| Boosted median, mean absolute error | 4.44 min |
| Interval coverage before calibration | 72.1% |
| Interval coverage after calibration | 80.5% |

The simple linear model had the lowest average error. Many terms in the generator are linear. A remaining question is how a calibrated linear model compares at the same interval width.

**A browser bug.** The default visibility was 18 km. With a minimum of 0.1 and an implicit step of 1, the browser accepted 17.1 or 18.1 and rejected 18. The fix sets a 0.1 km step. A regression test now checks the numeric defaults against their bounds and step sizes.

[Code change](https://github.com/syedayaan110/RailAI-Sentinel-X/commit/136fd87b941f5f58f3530a2346f0d69f576fdf8b) · [Reproduce all five runs](https://github.com/syedayaan110/RailAI-Sentinel-X/blob/main/docs/BENCHMARKS.md#reproduce-the-comparison) · [CI on Python 3.12 and 3.14](https://github.com/syedayaan110/RailAI-Sentinel-X/actions/runs/49049916899)

## 13 December 2026 · OPTIMUS

**Can a failed transaction corrupt undo?** The offline demo commits a task and tea expense, rejects a later batch, reopens the database and undoes the original batch. A second test simulates an error in the audit log after both the state and undo record have been written.

The temporary database retained the original records after failure. Undo restored the empty state. In CI, 18 tests passed and the Windows browser test was skipped. The 20 scripted outcomes sit inside one of those tests. Physical Windows voice and desktop checks remain open.

[Code change](https://github.com/syedayaan110/OPTIMUS/commit/3dcb4105e99d399e9fe9895e32a82b24983b3fed) · [Reproduce the session](https://github.com/syedayaan110/OPTIMUS/blob/main/docs/reviewer-guide.md) · [CI on Python 3.11](https://github.com/syedayaan110/OPTIMUS/actions/runs/49050002330)

## Roles and assistance

I led communication and task coordination for the RailAI hackathon team. OPTIMUS is a personal project shaped around my study routine. AI coding tools assisted with implementation, benchmark execution, tests and documentation for these entries.

<details>
<summary>Template for a future investigation</summary>

- Date:
- Repository and commit:
- Problem and expected behavior:
- What I implemented or investigated myself:
- Assistance used (including AI, if applicable):
- How I reproduced or tested it:
- Result, including failures or limitations:
- What I learned and can explain without assistance:

</details>
