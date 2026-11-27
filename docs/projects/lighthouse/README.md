# Lighthouse project tracker

`lighthouse-tracker.xlsx` is a simple two-tab tracker for Lighthouse (software) and its NAVIC CMS hardware.
Import it into Google Sheets (File → Import → Upload); the live copy is the Google Sheet.

- **Features**: ID, feature, area (Software/Hardware), description, priority, decision, owner, date, notes.
- **Build Tracker**: ID, feature, area, owner, status, start / due / done dates, notes. A due date turns red when it has passed and the item is not Done.

**Detailed version:** `lighthouse-tracker-detailed.xlsx` (generator `build_tracker_detailed.py`): Read me, Dashboard,
SW Features, SW Build, HW Requirements, HW Build, Milestones, RAID Log, Lists, with ID lookups, auto % complete,
schedule health and dashboard counts.

Seed rows are drafts. Regenerate: `python3 docs/projects/lighthouse/build_tracker.py`.
This repo is public while that decision is open: do not commit the filled-in tracker back here.
