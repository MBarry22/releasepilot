# Screenshot guide

Use for portfolio, README, and case study. Prefer **dark UI**, **no personal data** in frame, and **consistent** browser chrome (or crop chrome for marketing).

---

### 1. Landing hero

| | |
|---|---|
| **Route** | `/` |
| **Setup** | Default session (fresh or reset). |
| **Viewport** | 1440×900 (desktop) — hero + three preview cards visible. |
| **Caption** | “ReleasePilot landing: value proposition and illustrative risk/pipeline/audit previews.” |

---

### 2. Dashboard command center

| | |
|---|---|
| **Route** | `/dashboard` |
| **Setup** | Optional: run hero demo once so stat cards show an interesting deploy state. |
| **Viewport** | 1440×900. |
| **Caption** | “Operations dashboard: guided hero path, stats, priority release, incidents, audit snapshot.” |

---

### 3. Releases list

| | |
|---|---|
| **Route** | `/releases` |
| **Setup** | Default list; optionally apply a filter if the UI supports it. |
| **Viewport** | 1280×800. |
| **Caption** | “Release catalog with status and risk posture at a glance.” |

---

### 4. ASTRYX release detail — before hero demo

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` |
| **Setup** | Clear site data / fresh session; scroll to risk + deployment section. |
| **Viewport** | 1440×900. |
| **Caption** | “Hero release: risk assessment and context before running the scripted demo sequence.” |

---

### 5. ASTRYX release detail — after hero demo

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` |
| **Setup** | Click **Run hero demo sequence** on dashboard, then open this release; capture deployment timeline in rollback-recommended or rolling-back state. |
| **Viewport** | 1440×900. |
| **Caption** | “Same release after scripted path: timeline reflects simulated verification spike and rollback path.” |

---

### 6. Rollback recommended state

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` |
| **Setup** | State `rollback_recommended` — show orange rollback banner + **Start rollback** CTA. |
| **Viewport** | 390×844 (mobile) and 1440×900 (desktop) for two assets. |
| **Caption** | “Rollback recommendation: clear controls and simulator-only messaging.” |

---

### 7. Status update panel

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` |
| **Setup** | After **Generate status update**, capture expanded templates. |
| **Viewport** | 1280×800. |
| **Caption** | “Template-generated internal / customer / executive status updates from release context.” |

---

### 8. Postmortem card

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` or `/postmortems` |
| **Setup** | After **Create / refresh postmortem**; or show list entry on `/postmortems`. |
| **Viewport** | 1280×800. |
| **Caption** | “Structured postmortem draft: summary, impact, timeline, and follow-ups.” |

---

### 9. Incidents page

| | |
|---|---|
| **Route** | `/incidents` |
| **Setup** | Default seeded incidents visible. |
| **Viewport** | 1280×800. |
| **Caption** | “Incident response view: severity, service, and release correlation.” |

---

### 10. Case study — architecture section

| | |
|---|---|
| **Route** | `/case-study` |
| **Setup** | Scroll to architecture / stack / boundaries section. |
| **Viewport** | 1440×900. |
| **Caption** | “Case study: architecture overview and real vs demo boundaries.” |

---

### Mobile check (release detail)

| | |
|---|---|
| **Route** | `/releases/rel-astryx-asset-assignment-fix` |
| **Viewport** | 390×844 |
| **Caption** | “Mobile: vertical deployment phase list and full-width controls — no horizontal scroll.” |
