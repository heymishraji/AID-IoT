# Lighthouse project tracker

`lighthouse-tracker.xlsx` is the planning and build tracker for Lighthouse: the software (console) and the
NAVIC CMS hardware (vehicle tracker, belt pager, PTT handheld, SatCom unit). Import it into Google Sheets
(File → Import → Upload) and keep working there. The live copy is the Google Sheet, not this file.

Tabs: Read me · Dashboard · SW Features → SW Build · HW Requirements → HW Build · Milestones · RAID Log · Lists.
Plan in the register tabs (features, requirements), track in the build tabs; IDs (LH-SW-001, LH-HW-001) link them.
Seed rows are drafts built from `docs/PRODUCT-FACTS.md`, not decisions.

Regenerate the blank structure: `python3 docs/projects/lighthouse/build_tracker.py` (needs openpyxl).
This repo is public while that decision is open: do not commit the filled-in tracker back here.
