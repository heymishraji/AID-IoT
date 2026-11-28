"""Builds lighthouse-tracker-detailed.xlsx: the Lighthouse project tracker (software + hardware).
Run: python3 docs/projects/lighthouse/build_tracker_detailed.py  -> then import the .xlsx into Google Sheets.
Change dropdown values on the Lists tab of the sheet itself once it is live; this script is only the starting structure."""
from datetime import date
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.utils import get_column_letter as L

OUT = Path(__file__).with_name("lighthouse-tracker-detailed.xlsx")
MAXR = 1000          # rows covered by dropdowns, formulas and dashboard counts
FORMULA_ROWS = 300   # rows pre-filled with formulas on the build trackers
HDR = 4; FIRST = 5   # header row, first data row
F = "Arial"
NAVY = "1F2A44"; GREY = "EEF0F3"; LINE = "C9CED6"
thin = Side(style="thin", color=LINE)
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
DATE = "DD-MMM-YYYY"

wb = Workbook()

# ---------- Lists (dropdown sources) ----------
lists = {
    "Priority": ["P0 – Must have", "P1 – Should have", "P2 – Could have", "P3 – Won't have (now)"],
    "Feature status": ["Proposed", "Under review", "Approved", "Deferred", "Rejected"],
    "SW module": ["Map & live tracking", "Convoy planning", "Communications (PTT & messaging)", "Alerts & geofencing",
                  "Device management", "Users & access", "Reporting & replay", "Security & compliance",
                  "UI & display (night mode, symbology)", "Integrations & APIs", "Platform & infrastructure"],
    "SW stage": ["Not started", "Design", "In development", "Code review", "QA testing", "UAT", "Done"],
    "SW stage %": [0, 0.1, 0.4, 0.6, 0.75, 0.9, 1],
    "HW device": ["Vehicle tracker", "Belt pager", "PTT handheld", "SatCom unit", "Command-centre gateway", "All devices"],
    "HW subsystem": ["GNSS (NavIC / GPS)", "RF & radio", "SatCom modem", "Power & battery", "PCB & electronics",
                     "Antenna", "Enclosure & mechanical", "Firmware", "Display & controls", "Sensors", "Certification"],
    "HW req type": ["Functional", "Performance", "Environmental", "Regulatory", "Interface", "Manufacturing"],
    "HW phase": ["Not started", "Concept & spec", "Schematic design", "PCB layout", "Prototype build (EVT)",
                 "Bring-up & debug", "Design validation (DVT)", "Environmental & cert tests", "Pilot run (PVT)",
                 "Production ready"],
    "HW phase %": [0, 0.05, 0.15, 0.25, 0.4, 0.5, 0.65, 0.8, 0.9, 1],
    "Effort": ["XS (≤1 day)", "S (≤1 week)", "M (≤2 weeks)", "L (≤1 month)", "XL (>1 month)"],
    "Release": ["MVP", "Release 1", "Release 2", "Later"],
    "Test result": ["Not tested", "Pass", "Pass with issues", "Fail"],
    "Yes/No": ["No", "Yes"],
    "Team member": ["(add names)"],
    "RAID type": ["Risk", "Issue", "Assumption", "Dependency", "Decision"],
    "Severity": ["High", "Medium", "Low"],
    "RAID status": ["Open", "Mitigating", "Closed"],
    "Area": ["Software", "Hardware", "Both"],
}
ls = wb.active; ls.title = "Lists"
ref = {}
for c, (name, vals) in enumerate(lists.items(), 1):
    col = L(c)
    ls.cell(1, c, name).font = Font(name=F, bold=True, color="FFFFFF")
    ls.cell(1, c).fill = PatternFill("solid", fgColor=NAVY)
    for r, v in enumerate(vals, 2):
        cell = ls.cell(r, c, v); cell.font = Font(name=F)
        if isinstance(v, float) or v in (0, 1) and "%" in name: cell.number_format = "0%"
    ls.column_dimensions[col].width = max(14, max(len(str(v)) for v in vals + [name]) + 2)
    ref[name] = f"Lists!${col}$2:${col}$40"          # room to add values later
ls.freeze_panes = "A2"
ls.cell(43, 1, "Add or rename values in these columns; every dropdown in the tracker updates. Keep the stage/phase "
               "% columns in step with the stage/phase names beside them.").font = Font(name=F, italic=True)

def lookup_pct(cell, stage_list, pct_list):
    return f'=IF({cell}="","",IFERROR(INDEX({ref[pct_list]},MATCH({cell},{ref[stage_list]},0)),""))'

# ---------- generic sheet builder ----------
def make_sheet(title, subtitle, cols, rows=(), tab=None, freeze_col="C"):
    ws = wb.create_sheet(title)
    if tab: ws.sheet_properties.tabColor = tab
    ws["A1"] = title; ws["A1"].font = Font(name=F, bold=True, size=14, color=NAVY)
    ws["A2"] = subtitle; ws["A2"].font = Font(name=F, italic=True, color="555555")
    for i, c in enumerate(cols, 1):
        cell = ws.cell(HDR, i, c["h"])
        formula = "f" in c
        cell.font = Font(name=F, bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="4A5568" if formula else NAVY)
        cell.alignment = Alignment(wrap_text=True, vertical="center")
        cell.border = BOX
        ws.column_dimensions[L(i)].width = c.get("w", 16)
        if c.get("note"):
            from openpyxl.comments import Comment
            cell.comment = Comment(c["note"], "Tracker")
        if "dv" in c:
            dv = DataValidation(type="list", formula1=ref[c["dv"]], allow_blank=True, showErrorMessage=False)
            ws.add_data_validation(dv); dv.add(f"{L(i)}{FIRST}:{L(i)}{MAXR}")
        if c.get("date"):
            dv = DataValidation(type="date", operator="greaterThan", formula1="DATE(2020,1,1)", allow_blank=True,
                                error="Enter a date, e.g. 15-Dec-2026", showErrorMessage=True)
            ws.add_data_validation(dv); dv.add(f"{L(i)}{FIRST}:{L(i)}{MAXR}")
    ws.row_dimensions[HDR].height = 34
    # example / seed rows
    for r, row in enumerate(rows, FIRST):
        for i, c in enumerate(cols, 1):
            if "f" not in c and c["h"] in row: ws.cell(r, i, row[c["h"]])
    # formulas + formats + styling
    last = FIRST + max(FORMULA_ROWS, len(rows)) - 1 if any("f" in c for c in cols) else FIRST + max(len(rows), 50) - 1
    for r in range(FIRST, last + 1):
        for i, c in enumerate(cols, 1):
            cell = ws.cell(r, i)
            if "f" in c:
                cell.value = c["f"](r); cell.fill = PatternFill("solid", fgColor=GREY)
            cell.font = Font(name=F, size=10)
            cell.border = BOX
            cell.alignment = Alignment(wrap_text=c.get("wrap", False), vertical="top")
            if c.get("date"): cell.number_format = DATE
            if c.get("fmt"): cell.number_format = c["fmt"]
    ws.freeze_panes = f"{freeze_col}{FIRST}"
    ws.auto_filter.ref = f"A{HDR}:{L(len(cols))}{MAXR}"
    return ws

def col_of(cols, header):
    return L([c["h"] for c in cols].index(header) + 1)

def health(cols, done_header, done_value_cell_expr):
    """Schedule health: Done / Blocked / Overdue / Due ≤7 days / On track / No date."""
    end = col_of(cols, "Planned end"); blk = col_of(cols, "Blocked?")
    def f(r):
        return (f'=IF($A{r}="","",IF({done_value_cell_expr(r)},"Done",IF({blk}{r}="Yes","Blocked",'
                f'IF({end}{r}="","No date",IF(TODAY()>{end}{r},"Overdue",IF({end}{r}-TODAY()<=7,"Due ≤7 days","On track"))))))')
    return f

def status_colours(ws, col, mapping):
    rng = f"{col}{FIRST}:{col}{MAXR}"
    for text, colour in mapping.items():
        ws.conditional_formatting.add(rng, FormulaRule(formula=[f'${col}{FIRST}="{text}"'],
                                      fill=PatternFill("solid", fgColor=colour)))

GOOD, WARN, BAD, INFO, MUTE = "C6EFCE", "FFEB9C", "FFC7CE", "DDEBF7", "E7E6E6"
HEALTH = {"Done": GOOD, "On track": INFO, "Due ≤7 days": WARN, "Overdue": BAD, "Blocked": BAD}
PRIO = {"P0 – Must have": BAD, "P1 – Should have": WARN, "P2 – Could have": INFO, "P3 – Won't have (now)": MUTE}
today = date(2026, 11, 27)

# ---------- 1. SW Features (feature register) ----------
swf_cols = [
    {"h": "Feature ID", "w": 12, "note": "Unique, never reused: LH-SW-001, LH-SW-002 … The build tracker looks features up by this ID."},
    {"h": "Feature name", "w": 28, "wrap": True},
    {"h": "Module / epic", "w": 24, "dv": "SW module"},
    {"h": "Description", "w": 44, "wrap": True, "note": "What it does, in plain language."},
    {"h": "User story", "w": 40, "wrap": True, "note": "As a <role>, I want <capability> so that <outcome>."},
    {"h": "Primary user", "w": 18},
    {"h": "Priority", "w": 18, "dv": "Priority", "note": "MoSCoW. P0 = the release fails without it."},
    {"h": "Business value (1–5)", "w": 11, "note": "5 = highest value to the customer / mission."},
    {"h": "Effort", "w": 14, "dv": "Effort"},
    {"h": "Target release", "w": 13, "dv": "Release"},
    {"h": "Feature status", "w": 14, "dv": "Feature status",
     "note": "Proposed → Under review → Approved (then add it to SW Build) / Deferred / Rejected."},
    {"h": "Depends on (IDs)", "w": 16, "note": "Other feature IDs, comma separated."},
    {"h": "Hardware dependency (HW IDs)", "w": 18, "note": "IDs from HW Requirements, e.g. LH-HW-003."},
    {"h": "Acceptance criteria", "w": 44, "wrap": True, "note": "Testable conditions that make it 'done'."},
    {"h": "Requested by", "w": 16},
    {"h": "Feature owner", "w": 16, "dv": "Team member"},
    {"h": "Date added", "w": 13, "date": True},
    {"h": "Approved by", "w": 16},
    {"h": "Date approved", "w": 13, "date": True},
    {"h": "Links (spec, design)", "w": 24},
    {"h": "Notes", "w": 30, "wrap": True},
]
P0, P1, P2 = lists["Priority"][:3]
sw_seed = [
    ("Live convoy map", "Map & live tracking", "Shows every vehicle and person in a convoy on a map, updating in real time from NavIC/GPS fixes.",
     "As a convoy commander, I want to see all my units on one map so that I know where everyone is right now.", "Convoy commander", P0, 5, "L (≤1 month)", "MVP",
     "Position updates within 10 s of a device fix; units shown with correct symbol; works offline with cached map tiles."),
    ("Tactical symbology", "UI & display (night mode, symbology)", "Displays units with standard military map symbols and unit labels.",
     "As an operator, I want standard symbols so that I read the picture without a legend.", "Operator", P0, 4, "M (≤2 weeks)", "MVP",
     "Symbol set signed off by user; symbols legible at 1:50k zoom."),
    ("Night mode", "UI & display (night mode, symbology)", "Low-light display mode that preserves night vision.",
     "As an operator on night duty, I want a dim red/dark display so that I keep my night vision.", "Operator", P0, 4, "S (≤1 week)", "MVP",
     "One-tap toggle; no bright white areas; contrast passes WCAG AA."),
    ("Classification banner", "Security & compliance", "Shows the security classification of the screen and of exported material.",
     "As a security officer, I want every screen marked so that material is handled correctly.", "Security officer", P0, 3, "S (≤1 week)", "MVP",
     "Banner on every screen and export; level set by admin only."),
    ("Push-to-talk voice", "Communications (PTT & messaging)", "Group voice calls from the console to PTT handhelds.",
     "As a commander, I want to talk to a group of units at once so that orders reach everyone together.", "Convoy commander", P1, 5, "XL (>1 month)", "Release 1",
     "Talk groups configurable; call set-up < 2 s on network."),
    ("Geofence alerts", "Alerts & geofencing", "Alerts when a unit leaves a route corridor or enters a restricted zone.",
     "As a commander, I want an alert when a vehicle strays so that I can act at once.", "Convoy commander", P1, 4, "M (≤2 weeks)", "Release 1",
     "Alert within 30 s of breach; audible + visual; logged."),
    ("SOS / panic alert", "Alerts & geofencing", "Receives and escalates panic alerts raised from belt pagers and trackers.",
     "As a soldier in trouble, I want to press one button so that command knows where I am.", "Field user", P0, 5, "M (≤2 weeks)", "MVP",
     "Alert shown on console within 15 s; cannot be dismissed without acknowledgement."),
    ("Route replay", "Reporting & replay", "Replays a past convoy movement on the map with a timeline.",
     "As an analyst, I want to replay a convoy so that I can review incidents.", "Analyst", P2, 3, "M (≤2 weeks)", "Release 2",
     "Any 24 h window replayable at 1×–32×; export to PDF/CSV."),
    ("Device registry", "Device management", "Registers each hardware unit, its owner, firmware version and battery/health status.",
     "As an admin, I want to see every device and its health so that faulty units are swapped before a mission.", "Admin", P1, 4, "M (≤2 weeks)", "MVP",
     "Battery, last-seen and firmware shown per device; low-battery flag."),
    ("Role-based access", "Users & access", "Users get permissions by role (admin, commander, operator, viewer).",
     "As an admin, I want roles so that people see only what they should.", "Admin", P0, 4, "M (≤2 weeks)", "MVP",
     "Four roles; every action checked server-side; audit log of logins."),
]
sw_rows = []
for i, s in enumerate(sw_seed, 1):
    sw_rows.append(dict(zip(["Feature name", "Module / epic", "Description", "User story", "Primary user", "Priority",
                             "Business value (1–5)", "Effort", "Target release", "Acceptance criteria"], s),
                        **{"Feature ID": f"LH-SW-{i:03d}", "Feature status": "Proposed", "Date added": today,
                           "Requested by": "Product lead", "Notes": "Draft seed — confirm, edit or delete."}))
sw_rows[0]["Hardware dependency (HW IDs)"] = "LH-HW-001"
sw_rows[4]["Hardware dependency (HW IDs)"] = "LH-HW-004"
sw_rows[6]["Hardware dependency (HW IDs)"] = "LH-HW-003"
ws_swf = make_sheet("SW Features", "Software feature register: list, describe, prioritise and approve every Lighthouse feature here. "
                    "One row per feature. White = type here · grey = calculated.", swf_cols, sw_rows, tab="2B6CB0")
status_colours(ws_swf, col_of(swf_cols, "Priority"), PRIO)
status_colours(ws_swf, col_of(swf_cols, "Feature status"), {"Approved": GOOD, "Under review": WARN, "Rejected": MUTE, "Deferred": MUTE})

# ---------- 2. SW Build ----------
def look(sheet, cols_src, header, r):
    c = col_of(cols_src, header)
    return f"=IF($A{r}=\"\",\"\",IFERROR(INDEX('{sheet}'!${c}:${c},MATCH($A{r},'{sheet}'!$A:$A,0))&\"\",\"ID not found\"))"
swb_cols = [
    {"h": "Feature ID", "w": 12, "note": "Type an ID from SW Features. Name, module, priority and release fill in."},
    {"h": "Feature name", "w": 26, "f": lambda r: look("SW Features", swf_cols, "Feature name", r)},
    {"h": "Module / epic", "w": 22, "f": lambda r: look("SW Features", swf_cols, "Module / epic", r)},
    {"h": "Priority", "w": 16, "f": lambda r: look("SW Features", swf_cols, "Priority", r)},
    {"h": "Target release", "w": 12, "f": lambda r: look("SW Features", swf_cols, "Target release", r)},
    {"h": "Developer", "w": 16, "dv": "Team member"},
    {"h": "Reviewer / QA", "w": 16, "dv": "Team member"},
    {"h": "Sprint", "w": 10, "note": "e.g. S01, S02."},
    {"h": "Build stage", "w": 15, "dv": "SW stage"},
    {"h": "% complete", "w": 10, "fmt": "0%", "f": None},
    {"h": "Blocked?", "w": 9, "dv": "Yes/No"},
    {"h": "Blocker / reason", "w": 26, "wrap": True},
    {"h": "Planned start", "w": 13, "date": True},
    {"h": "Planned end", "w": 13, "date": True},
    {"h": "Actual start", "w": 13, "date": True},
    {"h": "Actual end", "w": 13, "date": True},
    {"h": "Slip (days)", "w": 10, "fmt": "0;-0;0", "f": None, "note": "Actual end − planned end. Positive = late."},
    {"h": "Schedule health", "w": 14, "f": None},
    {"h": "Test result", "w": 14, "dv": "Test result"},
    {"h": "Ticket / PR link", "w": 24},
    {"h": "Last updated", "w": 13, "date": True},
    {"h": "Notes", "w": 30, "wrap": True},
]
stage, pe, ae = col_of(swb_cols, "Build stage"), col_of(swb_cols, "Planned end"), col_of(swb_cols, "Actual end")
swb_cols[9]["f"] = lambda r: lookup_pct(f"{stage}{r}", "SW stage", "SW stage %")
swb_cols[16]["f"] = lambda r: f'=IF(OR({ae}{r}="",{pe}{r}=""),"",{ae}{r}-{pe}{r})'
swb_cols[17]["f"] = health(swb_cols, "Build stage", lambda r: f'{stage}{r}="Done"')
swb_rows = [
    {"Feature ID": "LH-SW-001", "Developer": "(add names)", "Sprint": "S01", "Build stage": "In development", "Blocked?": "No",
     "Planned start": date(2026, 12, 1), "Planned end": date(2026, 12, 26), "Actual start": date(2026, 12, 1),
     "Test result": "Not tested", "Last updated": today, "Notes": "Example row — overwrite."},
    {"Feature ID": "LH-SW-003", "Developer": "(add names)", "Sprint": "S01", "Build stage": "Not started", "Blocked?": "Yes",
     "Blocker / reason": "Waiting for night palette from brand library", "Planned start": date(2026, 12, 8),
     "Planned end": date(2026, 12, 15), "Test result": "Not tested", "Last updated": today, "Notes": "Example row — overwrite."},
]
ws_swb = make_sheet("SW Build", "Software build tracker: add a row when a feature is Approved; update stage, dates and blockers "
                    "as it is built. Grey columns calculate themselves.", swb_cols, swb_rows, tab="2B6CB0")
status_colours(ws_swb, col_of(swb_cols, "Schedule health"), HEALTH)
status_colours(ws_swb, col_of(swb_cols, "Test result"), {"Pass": GOOD, "Pass with issues": WARN, "Fail": BAD})

# ---------- 3. HW Requirements ----------
hwr_cols = [
    {"h": "HW ID", "w": 12, "note": "Unique, never reused: LH-HW-001 … The HW Build tracker looks items up by this ID."},
    {"h": "Requirement / item", "w": 28, "wrap": True},
    {"h": "Device", "w": 18, "dv": "HW device"},
    {"h": "Subsystem", "w": 20, "dv": "HW subsystem"},
    {"h": "Requirement type", "w": 15, "dv": "HW req type"},
    {"h": "Description", "w": 40, "wrap": True},
    {"h": "Target spec (measurable)", "w": 30, "wrap": True, "note": "A number that can be tested, e.g. '≥ 12 h battery at 1 fix / 10 s'."},
    {"h": "Standard / compliance", "w": 20, "note": "e.g. IP67, MIL-STD-810H method, IS/IEC, WPC/TEC."},
    {"h": "Priority", "w": 18, "dv": "Priority"},
    {"h": "Target release", "w": 13, "dv": "Release"},
    {"h": "Status", "w": 14, "dv": "Feature status"},
    {"h": "Linked SW features (IDs)", "w": 18},
    {"h": "Verification method", "w": 22, "note": "Test, inspection, analysis or demonstration — and where."},
    {"h": "Owner", "w": 16, "dv": "Team member"},
    {"h": "Date added", "w": 13, "date": True},
    {"h": "Approved by", "w": 16},
    {"h": "Date approved", "w": 13, "date": True},
    {"h": "Links (datasheet, drawing)", "w": 24},
    {"h": "Notes", "w": 30, "wrap": True},
]
hw_seed = [
    ("NavIC + GPS positioning", "Vehicle tracker", "GNSS (NavIC / GPS)", "Performance", "Dual-constellation fix for vehicle position.",
     "Position accuracy ≤ 5 m CEP; cold start ≤ 60 s", "IRNSS SPS ICD", P0, "MVP", "LH-SW-001", "Field test on known route"),
    ("Rugged enclosure", "Vehicle tracker", "Enclosure & mechanical", "Environmental", "Sealed housing for vehicle mounting.",
     "IP67; operates −20 °C to +60 °C; vibration per MIL-STD-810H 514.8", "IP67, MIL-STD-810H", P0, "MVP", "", "Lab test (external)"),
    ("SOS button", "Belt pager", "Display & controls", "Functional", "Guarded one-press panic button.",
     "Alert sent ≤ 5 s after 2 s hold; no false trigger in drop test", "", P0, "MVP", "LH-SW-007", "Demonstration"),
    ("PTT voice over radio", "PTT handheld", "RF & radio", "Functional", "Group push-to-talk voice with the console.",
     "Call set-up ≤ 2 s; audio clear at 90 dB ambient", "WPC / TEC approval", P1, "Release 1", "LH-SW-005", "Test"),
    ("Battery life", "Belt pager", "Power & battery", "Performance", "All-day operation on one charge.",
     "≥ 24 h at 1 fix / 30 s", "BIS IS 16046 (cells)", P0, "MVP", "", "Bench test"),
    ("SatCom fallback link", "SatCom unit", "SatCom modem", "Interface", "Sends position and alerts when no terrestrial network.",
     "Message latency ≤ 60 s; auto switch-over", "", P1, "Release 1", "LH-SW-001, LH-SW-007", "Field test"),
]
hw_rows = [dict(zip(["Requirement / item", "Device", "Subsystem", "Requirement type", "Description", "Target spec (measurable)",
                     "Standard / compliance", "Priority", "Target release", "Linked SW features (IDs)", "Verification method"], s),
                **{"HW ID": f"LH-HW-{i:03d}", "Status": "Proposed", "Date added": today,
                   "Notes": "Draft seed — confirm specs with hardware lead."}) for i, s in enumerate(hw_seed, 1)]
ws_hwr = make_sheet("HW Requirements", "Hardware register: every device requirement and spec, with a measurable target. "
                    "One row per requirement. White = type here · grey = calculated.", hwr_cols, hw_rows, tab="C05621")
status_colours(ws_hwr, col_of(hwr_cols, "Priority"), PRIO)
status_colours(ws_hwr, col_of(hwr_cols, "Status"), {"Approved": GOOD, "Under review": WARN, "Rejected": MUTE, "Deferred": MUTE})

# ---------- 4. HW Build ----------
hwb_cols = [
    {"h": "HW ID", "w": 12, "note": "Type an ID from HW Requirements. Item, device and priority fill in."},
    {"h": "Requirement / item", "w": 26, "f": lambda r: look("HW Requirements", hwr_cols, "Requirement / item", r)},
    {"h": "Device", "w": 16, "f": lambda r: look("HW Requirements", hwr_cols, "Device", r)},
    {"h": "Priority", "w": 16, "f": lambda r: look("HW Requirements", hwr_cols, "Priority", r)},
    {"h": "Hardware revision", "w": 11, "note": "Board / build revision, e.g. Rev A, Rev B."},
    {"h": "Build phase", "w": 22, "dv": "HW phase"},
    {"h": "% complete", "w": 10, "fmt": "0%", "f": None},
    {"h": "Engineer", "w": 16, "dv": "Team member"},
    {"h": "Vendor / supplier", "w": 18},
    {"h": "Qty built", "w": 9},
    {"h": "Blocked?", "w": 9, "dv": "Yes/No"},
    {"h": "Blocker / reason", "w": 26, "wrap": True, "note": "e.g. part lead time, failed test, waiting on vendor."},
    {"h": "Planned start", "w": 13, "date": True},
    {"h": "Planned end", "w": 13, "date": True},
    {"h": "Actual start", "w": 13, "date": True},
    {"h": "Actual end", "w": 13, "date": True},
    {"h": "Slip (days)", "w": 10, "fmt": "0;-0;0", "f": None, "note": "Actual end − planned end. Positive = late."},
    {"h": "Schedule health", "w": 14, "f": None},
    {"h": "Test result", "w": 14, "dv": "Test result"},
    {"h": "Measured result", "w": 22, "note": "What was measured against the target spec."},
    {"h": "Test report link", "w": 24},
    {"h": "Last updated", "w": 13, "date": True},
    {"h": "Notes", "w": 30, "wrap": True},
]
ph, hpe, hae = col_of(hwb_cols, "Build phase"), col_of(hwb_cols, "Planned end"), col_of(hwb_cols, "Actual end")
hwb_cols[6]["f"] = lambda r: lookup_pct(f"{ph}{r}", "HW phase", "HW phase %")
hwb_cols[16]["f"] = lambda r: f'=IF(OR({hae}{r}="",{hpe}{r}=""),"",{hae}{r}-{hpe}{r})'
hwb_cols[17]["f"] = health(hwb_cols, "Build phase", lambda r: f'{ph}{r}="Production ready"')
hwb_rows = [
    {"HW ID": "LH-HW-001", "Hardware revision": "Rev A", "Build phase": "Schematic design", "Engineer": "(add names)",
     "Blocked?": "No", "Planned start": date(2026, 11, 16), "Planned end": date(2026, 12, 11), "Actual start": date(2026, 11, 18),
     "Test result": "Not tested", "Last updated": today, "Notes": "Example row — overwrite."},
]
ws_hwb = make_sheet("HW Build", "Hardware build tracker: one row per requirement per hardware revision. Move it through the phases "
                    "and record test results against the target spec.", hwb_cols, hwb_rows, tab="C05621")
status_colours(ws_hwb, col_of(hwb_cols, "Schedule health"), HEALTH)
status_colours(ws_hwb, col_of(hwb_cols, "Test result"), {"Pass": GOOD, "Pass with issues": WARN, "Fail": BAD})

# ---------- 5. Milestones ----------
ms_cols = [
    {"h": "Milestone ID", "w": 12}, {"h": "Milestone", "w": 30, "wrap": True},
    {"h": "Area", "w": 11, "dv": "Area"}, {"h": "Release", "w": 12, "dv": "Release"},
    {"h": "Exit criteria", "w": 40, "wrap": True},
    {"h": "Owner", "w": 16, "dv": "Team member"},
    {"h": "Planned date", "w": 13, "date": True}, {"h": "Forecast date", "w": 13, "date": True},
    {"h": "Actual date", "w": 13, "date": True},
    {"h": "Slip (days)", "w": 10, "fmt": "0;-0;0", "f": lambda r: f'=IF(OR(I{r}="",G{r}=""),IF(OR(H{r}="",G{r}=""),"",H{r}-G{r}),I{r}-G{r})',
     "note": "Actual (or forecast, if not yet reached) − planned."},
    {"h": "Status", "w": 12, "f": lambda r: f'=IF(A{r}="","",IF(I{r}<>"","Reached",IF(G{r}="","No date",IF(TODAY()>G{r},"Overdue","Upcoming"))))'},
    {"h": "Notes", "w": 30, "wrap": True},
]
ms_seed = [("Feature list frozen for MVP", "Both", "MVP", "All MVP rows in SW Features and HW Requirements are Approved or Deferred.", date(2026, 12, 15)),
           ("EVT prototypes in hand", "Hardware", "MVP", "Rev A trackers and pagers built and powered on.", date(2027, 2, 15)),
           ("MVP software feature-complete", "Software", "MVP", "Every MVP feature at UAT or Done.", date(2027, 3, 15)),
           ("Field trial", "Both", "MVP", "End-to-end convoy run with hardware and Lighthouse.", date(2027, 4, 15))]
ms_rows = [dict(zip(["Milestone", "Area", "Release", "Exit criteria", "Planned date"], s), **{"Milestone ID": f"M{i:02d}", "Notes": "Draft — set real dates."})
           for i, s in enumerate(ms_seed, 1)]
ws_ms = make_sheet("Milestones", "Release milestones and stage gates for software and hardware together.", ms_cols, ms_rows, tab="276749")
status_colours(ws_ms, "K", {"Reached": GOOD, "Overdue": BAD, "Upcoming": INFO})

# ---------- 6. RAID log ----------
raid_cols = [
    {"h": "RAID ID", "w": 10}, {"h": "Type", "w": 12, "dv": "RAID type"}, {"h": "Area", "w": 11, "dv": "Area"},
    {"h": "Title", "w": 30, "wrap": True}, {"h": "Description", "w": 40, "wrap": True},
    {"h": "Impact", "w": 10, "dv": "Severity"}, {"h": "Likelihood", "w": 11, "dv": "Severity"},
    {"h": "Linked IDs", "w": 16, "note": "Feature / HW / milestone IDs affected."},
    {"h": "Mitigation / action", "w": 36, "wrap": True},
    {"h": "Owner", "w": 16, "dv": "Team member"}, {"h": "Raised on", "w": 13, "date": True},
    {"h": "Due by", "w": 13, "date": True}, {"h": "Status", "w": 12, "dv": "RAID status"},
    {"h": "Closed on", "w": 13, "date": True}, {"h": "Notes", "w": 30, "wrap": True},
]
raid_rows = [{"RAID ID": "R-001", "Type": "Risk", "Area": "Hardware", "Title": "Long lead time on NavIC modules",
              "Description": "NavIC-capable GNSS modules may have 8–12 week lead times, delaying EVT.", "Impact": "High", "Likelihood": "Medium",
              "Linked IDs": "LH-HW-001, M02", "Mitigation / action": "Order samples now; qualify a second module.", "Raised on": today,
              "Status": "Open", "Notes": "Example row — overwrite."}]
ws_raid = make_sheet("RAID Log", "Risks, assumptions, issues, dependencies and decisions that affect the build.", raid_cols, raid_rows, tab="9B2C2C", freeze_col="B")
status_colours(ws_raid, "F", {"High": BAD, "Medium": WARN, "Low": GOOD})
status_colours(ws_raid, "M", {"Open": BAD, "Mitigating": WARN, "Closed": GOOD})

# ---------- Dashboard ----------
db = wb.create_sheet("Dashboard", 0)
db.sheet_properties.tabColor = NAVY
db["A1"] = "Lighthouse — project dashboard"; db["A1"].font = Font(name=F, bold=True, size=16, color=NAVY)
db["A2"] = '="Counts update automatically from the other tabs · today: "&TEXT(TODAY(),"dd-mmm-yyyy")'
db["A2"].font = Font(name=F, italic=True, color="555555")
def rng(sheet, cols_src, header): c = col_of(cols_src, header); return f"'{sheet}'!${c}${FIRST}:${c}${MAXR}"
def block(top, left, title, label_hdr, labels, formulas):
    db.cell(top, left, title).font = Font(name=F, bold=True, size=12, color=NAVY)
    hdrs = [label_hdr] + [f[0] for f in formulas]
    for j, h in enumerate(hdrs):
        c = db.cell(top + 1, left + j, h); c.font = Font(name=F, bold=True, color="FFFFFF")
        c.fill = PatternFill("solid", fgColor=NAVY); c.border = BOX; c.alignment = Alignment(wrap_text=True)
    for i, lab in enumerate(labels):
        r = top + 2 + i
        c = db.cell(r, left, lab); c.font = Font(name=F); c.border = BOX
        for j, (_, fn) in enumerate(formulas, 1):
            c = db.cell(r, left + j, fn(f"{L(left)}{r}")); c.font = Font(name=F); c.border = BOX
            c.alignment = Alignment(horizontal="center")
    r = top + 2 + len(labels)
    c = db.cell(r, left, "Total"); c.font = Font(name=F, bold=True); c.border = BOX
    for j in range(1, len(formulas) + 1):
        col = L(left + j)
        c = db.cell(r, left + j, f"=SUM({col}{top+2}:{col}{r-1})"); c.font = Font(name=F, bold=True); c.border = BOX
        c.alignment = Alignment(horizontal="center")
    return r + 2

sw_p, sw_s = rng("SW Features", swf_cols, "Priority"), rng("SW Features", swf_cols, "Feature status")
hw_p, hw_s = rng("HW Requirements", hwr_cols, "Priority"), rng("HW Requirements", hwr_cols, "Status")
r = block(4, 1, "Software features by priority and status", "Priority", lists["Priority"],
          [(s, (lambda s: lambda lab: f'=COUNTIFS({sw_p},{lab},{sw_s},"{s}")')(s)) for s in lists["Feature status"]])
r = block(r, 1, "Hardware requirements by priority and status", "Priority", lists["Priority"],
          [(s, (lambda s: lambda lab: f'=COUNTIFS({hw_p},{lab},{hw_s},"{s}")')(s)) for s in lists["Feature status"]])
swst, swh = rng("SW Build", swb_cols, "Build stage"), rng("SW Build", swb_cols, "Schedule health")
r2 = block(4, 8, "Software build by stage", "Build stage", lists["SW stage"],
           [("Items", lambda lab: f"=COUNTIFS({swst},{lab})"),
            ("Overdue", lambda lab: f'=COUNTIFS({swst},{lab},{swh},"Overdue")'),
            ("Blocked", lambda lab: f'=COUNTIFS({swst},{lab},{swh},"Blocked")')])
hwst, hwh = rng("HW Build", hwb_cols, "Build phase"), rng("HW Build", hwb_cols, "Schedule health")
r2 = block(r2, 8, "Hardware build by phase", "Build phase", lists["HW phase"],
           [("Items", lambda lab: f"=COUNTIFS({hwst},{lab})"),
            ("Overdue", lambda lab: f'=COUNTIFS({hwst},{lab},{hwh},"Overdue")'),
            ("Blocked", lambda lab: f'=COUNTIFS({hwst},{lab},{hwh},"Blocked")')])
# headline numbers
swpct, hwpct = rng("SW Build", swb_cols, "% complete"), rng("HW Build", hwb_cols, "% complete")
kpis = [("Software build progress (average % complete)", f'=IFERROR(AVERAGE({swpct}),0)', "0%"),
        ("Hardware build progress (average % complete)", f'=IFERROR(AVERAGE({hwpct}),0)', "0%"),
        ("Open high-impact risks and issues", "=COUNTIFS('RAID Log'!$F$5:$F$1000,\"High\",'RAID Log'!$M$5:$M$1000,\"<>Closed\")", "0"),
        ("Milestones overdue", "=COUNTIFS('Milestones'!$K$5:$K$1000,\"Overdue\")", "0")]
top = max(r, r2)
db.cell(top, 1, "Headline numbers").font = Font(name=F, bold=True, size=12, color=NAVY)
for i, (lab, fm, nf) in enumerate(kpis, 1):
    a = db.cell(top + i, 1, lab); a.font = Font(name=F); a.border = BOX
    db.merge_cells(start_row=top + i, start_column=1, end_row=top + i, end_column=4)
    b = db.cell(top + i, 5, fm); b.font = Font(name=F, bold=True); b.number_format = nf; b.border = BOX
    b.alignment = Alignment(horizontal="center")
db.column_dimensions["A"].width = 24; db.column_dimensions["H"].width = 26
for c in "BCDEFIJK": db.column_dimensions[c].width = 12
db.column_dimensions["G"].width = 3

# ---------- Read me ----------
rm = wb.create_sheet("Read me", 0)
rm.sheet_properties.tabColor = "718096"
rm.column_dimensions["A"].width = 26; rm.column_dimensions["B"].width = 100
lines = [
    ("Lighthouse project tracker", None),
    ("What this is", "One workbook for planning and tracking the Lighthouse project: the software (Lighthouse console) and the hardware "
                     "(vehicle tracker, belt pager, PTT handheld, SatCom unit). Plan in the register tabs, track in the build tabs."),
    ("", ""),
    ("TABS", None),
    ("Dashboard", "Read-only summary: counts by priority, status, stage and phase; overdue and blocked items; headline progress."),
    ("SW Features", "STEP 1 — the software feature register. List every feature, describe it, prioritise it and move it to Approved."),
    ("SW Build", "STEP 2 — one row per approved feature. Type the Feature ID; track developer, stage, dates, blockers and test result."),
    ("HW Requirements", "STEP 1 (hardware) — every device requirement with a measurable target spec and the standard it must meet."),
    ("HW Build", "STEP 2 (hardware) — one row per requirement per hardware revision (Rev A, Rev B …), moved through the build phases."),
    ("Milestones", "Release gates shared by software and hardware (feature freeze, EVT, feature-complete, field trial)."),
    ("RAID Log", "Risks, assumptions, issues, dependencies and decisions."),
    ("Lists", "The values behind every dropdown. Edit here once; every tab follows. Add team names under 'Team member'."),
    ("", ""),
    ("HOW TO USE", None),
    ("Cell colours", "White cells: type here. Grey cells and grey headers: formulas — do not type over them. Hover a header with a "
                     "small triangle for guidance."),
    ("IDs", "Software: LH-SW-001, LH-SW-002 …  Hardware: LH-HW-001 …  Milestones: M01 …  Risks: R-001 …  Never reuse or renumber an ID; "
            "if a feature is dropped, set it to Rejected rather than deleting the row."),
    ("Workflow", "Proposed → Under review → Approved → copy the ID into the build tab → update weekly → Done / Production ready."),
    ("Priority", "P0 Must have (release fails without it) · P1 Should have · P2 Could have · P3 Won't have now (kept for later)."),
    ("Software stages", "Not started → Design → In development → Code review → QA testing → UAT → Done. % complete follows the stage. "
                        "Use 'Blocked? = Yes' instead of changing the stage when work stops."),
    ("Hardware phases", "Not started → Concept & spec → Schematic → PCB layout → Prototype build (EVT) → Bring-up & debug → "
                        "Design validation (DVT) → Environmental & cert tests → Pilot run (PVT) → Production ready."),
    ("Schedule health", "Calculated: Done · Blocked · Overdue (past planned end) · Due ≤7 days · On track · No date."),
    ("Weekly routine", "1) Each owner updates stage, dates, blocker and 'Last updated' on their rows. 2) Review the Dashboard: overdue, "
                       "blocked, open high risks. 3) Move new features through review. 4) Log new risks in RAID Log."),
    ("Seed rows", "Rows marked 'Draft seed' or 'Example row' are starting suggestions from what we know of Lighthouse and NAVIC CMS. "
                  "Confirm, edit or delete them; they are not decisions."),
    ("Scaling up", "Dropdowns, formulas and counts cover rows 5–1000 (formulas pre-filled to row 304; copy a grey cell down for more). "
                   "For a second project, copy the file and change the ID prefix."),
    ("Google Sheets", "File → Import → Upload → 'Replace spreadsheet' (or open the .xlsx from Drive and File → Save as Google Sheets)."),
]
for i, (a, b) in enumerate(lines, 1):
    ca = rm.cell(i, 1, a); cb = rm.cell(i, 2, b)
    if b is None:
        ca.font = Font(name=F, bold=True, size=16 if i == 1 else 12, color=NAVY)
    else:
        ca.font = Font(name=F, bold=True); cb.font = Font(name=F); cb.alignment = Alignment(wrap_text=True, vertical="top")
        ca.alignment = Alignment(vertical="top")

wb.move_sheet("Lists", offset=len(wb.sheetnames))
wb.active = 0
wb.save(OUT)
print("wrote", OUT)
