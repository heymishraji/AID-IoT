"""Builds lighthouse-tracker.xlsx: a simple two-tab Lighthouse tracker for Google Sheets.
Run: python3 docs/projects/lighthouse/build_tracker.py, then File > Import in Google Sheets.
(The earlier detailed 9-tab version is in git history, commit before 2026-11-27 simplification.)"""
from datetime import date
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule

OUT = Path(__file__).with_name("lighthouse-tracker.xlsx")
ROWS = 500
F, NAVY = "Arial", "1F2A44"
side = Side(style="thin", color="C9CED6"); BOX = Border(left=side, right=side, top=side, bottom=side)
fill = lambda c: PatternFill("solid", fgColor=c)
RED, AMBER, GREEN, GREY = "FFC7CE", "FFEB9C", "C6EFCE", "E7E6E6"

def sheet(wb, title, cols, rows):
    ws = wb.create_sheet(title)
    for i, (h, w, opts) in enumerate(cols, 1):
        c = ws.cell(1, i, h)
        c.font = Font(name=F, bold=True, color="FFFFFF"); c.fill = fill(NAVY); c.border = BOX
        c.alignment = Alignment(vertical="center", wrap_text=True)
        col = c.column_letter
        ws.column_dimensions[col].width = w
        if isinstance(opts, list):
            dv = DataValidation(type="list", formula1='"' + ",".join(opts) + '"', allow_blank=True)
            ws.add_data_validation(dv); dv.add(f"{col}2:{col}{ROWS}")
    for r in range(2, ROWS + 1):
        for i, (h, w, opts) in enumerate(cols, 1):
            c = ws.cell(r, i); c.font = Font(name=F, size=10); c.border = BOX
            c.alignment = Alignment(vertical="top", wrap_text=w >= 30)
            if opts == "date": c.number_format = "DD-MMM-YYYY"
    for r, row in enumerate(rows, 2):
        for i, v in enumerate(row, 1): ws.cell(r, i, v)
    ws.row_dimensions[1].height = 24
    ws.freeze_panes = "C2"
    ws.auto_filter.ref = f"A1:{ws.cell(1, len(cols)).column_letter}{ROWS}"
    return ws

def colour(ws, col, values):
    for v, c in values.items():
        ws.conditional_formatting.add(f"{col}2:{col}{ROWS}", FormulaRule(formula=[f'${col}2="{v}"'], fill=fill(c)))

wb = Workbook(); wb.remove(wb.active)
AREA = ["Software", "Hardware"]
PRIO = ["High", "Medium", "Low"]

# Tab 1: feature list
feat = [("ID", 9, None), ("Feature", 26, None), ("Area", 11, AREA), ("Description", 50, None),
        ("Priority", 10, PRIO), ("Decision", 12, ["Idea", "Approved", "Later", "Dropped"]),
        ("Owner", 14, None), ("Added on", 13, "date"), ("Notes", 30, None)]
d = date(2026, 11, 27)
seed = [
    ("Live convoy map", "Software", "Every vehicle and person in the convoy on one map, updating in real time.", "High"),
    ("Night mode", "Software", "Dark, dim display that protects night vision.", "High"),
    ("Map symbols", "Software", "Standard military symbols and unit labels on the map.", "High"),
    ("SOS alert", "Software", "Panic alerts from pagers and trackers pop up on the console and must be acknowledged.", "High"),
    ("Push-to-talk", "Software", "Group voice calls from the console to handhelds.", "Medium"),
    ("Route replay", "Software", "Replay a past convoy journey on the map.", "Low"),
    ("Vehicle tracker", "Hardware", "NavIC + GPS tracker for vehicles; rugged, waterproof (IP67).", "High"),
    ("Belt pager", "Hardware", "Wearable unit with SOS button; at least 24 h battery.", "High"),
    ("PTT handheld", "Hardware", "Push-to-talk radio handset.", "Medium"),
    ("SatCom unit", "Hardware", "Sends position and alerts by satellite where there is no network.", "Medium"),
]
count = {"Software": 0, "Hardware": 0}; rows = []
for n, a, desc, p in seed:
    count[a] += 1
    rows.append((f"{'SW' if a == 'Software' else 'HW'}-{count[a]:02d}", n, a, desc, p, "Idea", "", d, "Draft — edit or delete"))
ws1 = sheet(wb, "Features", feat, rows)
colour(ws1, "E", {"High": RED, "Medium": AMBER, "Low": GREEN})
colour(ws1, "F", {"Approved": GREEN, "Dropped": GREY, "Later": GREY})

# Tab 2: build tracker
STATUS = ["Not started", "In progress", "Testing", "Done", "Blocked"]
trk = [("ID", 9, None), ("Feature", 26, None), ("Area", 11, AREA), ("Owner", 14, None),
       ("Status", 13, STATUS), ("Start date", 13, "date"), ("Due date", 13, "date"),
       ("Done date", 13, "date"), ("Notes / blockers", 40, None)]
trows = [("SW-01", "Live convoy map", "Software", "", "In progress", date(2026, 12, 1), date(2026, 12, 26), None, "Example row"),
         ("HW-01", "Vehicle tracker", "Hardware", "", "Not started", date(2026, 12, 1), date(2027, 1, 31), None, "Example row")]
ws2 = sheet(wb, "Build Tracker", trk, trows)
colour(ws2, "E", {"Done": GREEN, "Testing": AMBER, "In progress": "DDEBF7", "Blocked": RED})
# Due date turns red when it has passed and the item is not Done
ws2.conditional_formatting.add(f"G2:G{ROWS}", FormulaRule(formula=['AND($G2<>"",$G2<TODAY(),$E2<>"Done")'],
                               fill=fill(RED), font=Font(name=F, bold=True, color="9C0006")))
wb.save(OUT); print("wrote", OUT)
