> Archivo histórico. Este material ya no forma parte de los perfiles activos.

# What to borrow from four prize projects

Selection: two competitions, four public descriptions with an observable input and output. This sample favors hardware. It cannot establish why teams won or which AI assistants they used. Links describe published artifacts, not necessarily the exact code judged. No third-party code was imported.

## On-device AI and web

Chrome named BrowseGraph the extension winner for [Best hybrid AI app](https://developer.chrome.com/blog/ai-challenge-winners). The [author’s submission](https://devpost.com/software/browsegraph) describes PGlite and pgvector for browser storage, Gemini Nano for local filtering and summaries, React Flow for relationships and cmdk for search. The author reports difficulty with smaller-model prompts.

**Adaptation:** test retrieval separately from generation. Give the model two known documents and a question with a checkable answer. Reveal the source when the user selects the result. Measure the wrong-source case before adding a graph. A graph database or a specific model is unnecessary for this test.

## Physical prototypes

GitHub lists these three among the [2025 For the Love of Code winners](https://github.blog/open-source/from-karaoke-terminals-to-ai-resumes-the-winners-of-githubs-for-the-love-of-code-challenge/) in its hardware category. The announcement groups the top three without establishing an internal ranking.

| Project and technical source | Observed system | HAE-OS adaptation |
| --- | --- | --- |
| [Plane Tracker](https://github.com/cpstroum/flight-tracker-bluefruit) | Laptop sends flight data over Bluetooth to a Bluefruit board and TFT display. The build log stages mock messages before live data. | Replay a fixed input before integrating a real sensor. Keep replay available during the demo. |
| [Cadrephoto](https://github.com/ozh/cadrephoto) | Email supplies images to a Python process on Raspberry Pi. An e-ink screen displays the photo. The repo includes troubleshooting tests. | Test input and output independently. Use an interaction the audience already knows. |
| [BuildIn](https://github.com/SUNSET-Sejong-University/BuildIn) | GitHub build status drives an Arduino traffic light. | Show a state change in one glance. Add text so color is optional. Distinguish missing data from success. |

## Decisions for HAE-OS

The shared unit is one demonstrable action. The [base workflow](../../profiles/base.md) ties it to a scoring criterion. Each profile adds a test at a different boundary. Our time boxes, human approvals and failure tests are design choices. These sources give no basis for reproducing a private agent setup.

Next experiment: run the [sensor rehearsal](DEMO.md) twice, first with replay and then with a device. Record time to first visible result, incorrect states and recovery time. Keep the simpler approach if both satisfy the same rubric. Check event rules before reusing prior work or showing simulated data.
