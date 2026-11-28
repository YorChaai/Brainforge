# Graph Report - geminibikingames  (2026-11-28)

## Corpus Check
- 48 files · ~349,889 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: .bat 7, (none) 4, .webmanifest 1)

## Summary
- 386 nodes · 473 edges · 28 communities (14 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `accafa2e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- app.js
- prompts.js
- main.dart
- server.py
- openModule
- _AppLaunchCardState
- syncWebLabWithWorkspace
- manifest.json
- initCustomSelects
- content.js
- sw.js
- 🏛️ ARSITEKTUR ISI SETIAP MODUL (STRUKTUR 5 PILAR ADAPTIF)
- promt Kutip.md
- Ponytail: The Lazy Senior Developer
- brainforge_app
- widget_test.dart
- _GridPainter
- _openDualSettings
- BrainForgeApp
- getInggriskuUrl

## God Nodes (most connected - your core abstractions)
1. `openModule()` - 13 edges
2. `renderDashboard()` - 9 edges
3. `renderDiagnosticAndPlanModal()` - 9 edges
4. `recordSession()` - 8 edges
5. `syncWebLabWithWorkspace()` - 8 edges
6. `showToast()` - 7 edges
7. `escapeHtml()` - 7 edges
8. `speakText()` - 7 edges
9. `stopSpeech()` - 7 edges
10. `renderTopicBrowser()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `renderDiagnosticAndPlanModal()` --calls--> `showToast()`  [EXTRACTED]
  app.js → app.js  _Bridges community 6 → community 4_

## Import Cycles
- None detected.

## Communities (28 total, 14 thin omitted)

### Community 0 - "app.js"
Cohesion: 0.01
Nodes (138): activeStarFilters, arCustomBox, arCustomInput, arPassageText, arPassageTitle, arReadingBox, arRecallBox, arResultBox (+130 more)

### Community 1 - "prompts.js"
Cohesion: 0.12
Nodes (20): adaptTopicToGameMechanic(), buildAdvancedPrompt(), _buildRawAdvancedPrompt(), CURATED_TOPIC_CATEGORIES, DEFAULT_MODULES, DIALOGUE_SCRIPTS, FOURTEEN_DAY_SPEAKING_PLAN, generateTopicPoolForModule() (+12 more)

### Community 2 - "main.dart"
Cohesion: 0.03
Nodes (54): _ActivePage, _animController, _brainForgeController, _brainForgeGameCount, _brainForgeScrollY, build, _buildFloatingBackWebView, _buildMathAllStyleDashboard (+46 more)

### Community 3 - "server.py"
Cohesion: 0.11
Nodes (6): auto_paste_after_delay(), _worker(), BrainForgeHandler, DualStackServer, is_target_browser_foreground(), send_ctrl_v_native()

### Community 4 - "openModule"
Cohesion: 0.14
Nodes (23): escapeHtml(), getAllModules(), getInteractionBadge(), getModuleStarPriority(), getRankInfo(), getTodayStr(), initWebLabForModule(), langLabel() (+15 more)

### Community 5 - "_AppLaunchCardState"
Cohesion: 0.28
Nodes (6): _AppLaunchCard, _AppLaunchCardState, BrainForgeHubPage, _BrainForgeHubPageState, _DualSettingsScreen, _DualSettingsScreenState

### Community 6 - "syncWebLabWithWorkspace"
Cohesion: 0.10
Nodes (26): checkMathAnswer(), checkMiniGameAnswer(), cleanMarkdownForSpeech(), extractMeaningfulKeywords(), generateMathQuestion(), getScenarioListForModule(), hasNativeFlutterBridge(), loadAudioScenario() (+18 more)

### Community 7 - "manifest.json"
Cohesion: 0.33
Nodes (5): content_scripts, description, manifest_version, name, version

### Community 8 - "initCustomSelects"
Cohesion: 0.67
Nodes (4): closeAllCustomSelects(), closeTopicBrowser(), initCustomSelects(), sync()

### Community 10 - "content.js"
Cohesion: 0.60
Nodes (3): applyFullscreen(), findCanvasIframe(), isInggriskuTarget()

### Community 12 - "🏛️ ARSITEKTUR ISI SETIAP MODUL (STRUKTUR 5 PILAR ADAPTIF)"
Cohesion: 0.15
Nodes (12): 1. Banner & Navigasi Modul, 2. Teks Narasi Lengkap (Penulisan Ulang Utuh & Mengalir), 3. Poin-Poin Analisis Mendalam & Terstruktur, 4. Prosedur, Visualisasi Alur, & Diagram Logika, 5. Toolkit Aksi, Template Siap Pakai, & Glosarium, 🏛️ ARSITEKTUR ISI SETIAP MODUL (STRUKTUR 5 PILAR ADAPTIF), MASTER PROMPT 2.0: TRANSFORMASI NASKAH & REKONSTRUKSI MODULAR DINAMIS, Pedoman Pembagian Modul: (+4 more)

### Community 13 - "promt Kutip.md"
Cohesion: 0.40
Nodes (4): Daftar topik yang dibahas, Informasi tambahan yang tersirat dalam teks (OPSIONAL, pisahkan dari hasil utama, dan WAJIB tetap berbasis kutipan jika digunakan), Penjelasan detail untuk setiap topik, Ringkasan isi teks (Gambaran umum, tanpa menghilangkan konteks utama, maksimal 3–5 kalimat, tanpa interpretasi tambahan)

### Community 14 - "Ponytail: The Lazy Senior Developer"
Cohesion: 0.50
Nodes (3): Lazy, Not Negligent, Ponytail: The Lazy Senior Developer, The 7-Rung Decision Ladder

### Community 27 - "getInggriskuUrl"
Cohesion: 0.50
Nodes (4): getInggriskuUrl(), openInggriskuWeb(), syncHubSettingsUI(), useInggriskuShortUrl()

## Knowledge Gaps
- **55 isolated node(s):** `_ActivePage`, `_animController`, `_brainForgeController`, `_brainForgeGameCount`, `_brainForgeScrollY` (+50 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 281 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `_AppLaunchCardState` connect `_AppLaunchCardState` to `main.dart`?**
  _High betweenness centrality (0.002) - this node is a cross-community bridge._
- **What connects `_ActivePage`, `_animController`, `_brainForgeController` to the rest of the system?**
  _55 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `app.js` be split into smaller, more focused modules?**
  _Cohesion score 0.0136986301369863 - nodes in this community are weakly interconnected._
- **Why does `initCustomSelects()` connect `initCustomSelects` to `app.js`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `prompts.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `closeAllCustomSelects()` connect `initCustomSelects` to `app.js`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._
- **Should `main.dart` be split into smaller, more focused modules?**
  _Cohesion score 0.02857142857142857 - nodes in this community are weakly interconnected._