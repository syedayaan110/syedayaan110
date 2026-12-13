# Engineering log

[Back to the profile](README.md) · [RailAI Sentinel X](https://github.com/syedayaan110/RailAI-Sentinel-X) · [OPTIMUS](https://github.com/syedayaan110/OPTIMUS)

## 13 December 2026 · RailAI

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
