"""Build the Wedding Photography Profit Model workbook.

Rebuild with:  python3 build_sheet.py
Then recalc:   python3 /root/.claude/skills/synced/xlsx/scripts/recalc.py wedding-photography-profit-model.xlsx
"""
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                   "wedding-photography-profit-model.xlsx")

# ---------------------------------------------------------------- style kit
FONT = "Arial"
BLUE   = "0000FF"   # hardcoded input you type
BLACK  = "000000"   # formula
GREEN  = "008000"   # link to another sheet
WHITE  = "FFFFFF"
NAVY   = "1F3864"
YELLOW = "FFFF00"   # key assumption / fill me in
GREY   = "F2F2F2"
PEACH  = "FCE4D6"   # example row

def f(sz=10, b=False, color=BLACK, italic=False):
    return Font(name=FONT, size=sz, bold=b, color=color, italic=italic)

TITLE_F   = f(14, True, WHITE)
TITLE_FIL = PatternFill("solid", fgColor=NAVY)
SEC_F     = f(11, True, WHITE)
SEC_FIL   = PatternFill("solid", fgColor="4472C4")
HDR_F     = f(9, True, WHITE)
HDR_FIL   = PatternFill("solid", fgColor="2F5597")
IN_FIL    = PatternFill("solid", fgColor=YELLOW)
EX_FIL    = PatternFill("solid", fgColor=PEACH)
TOT_FIL   = PatternFill("solid", fgColor="D9E1F2")
NOTE_F    = f(9, color="595959", italic=True)

thin = Side(style="thin", color="BFBFBF")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)
TOP_BORDER = Border(top=Side(style="thin", color="404040"))

MONEY  = '$#,##0;($#,##0);"-"'
MONEY2 = '$#,##0.00;($#,##0.00);"-"'
PCT    = '0.0%'
HRS    = '0.0'
DATE   = 'mm/dd/yyyy'
NUM    = '#,##0'

def put(ws, cell, value, *, font=None, fill=None, fmt=None, align=None, border=False, wrap=False):
    c = ws[cell]
    c.value = value
    c.font = font or f()
    if fill: c.fill = fill
    if fmt: c.number_format = fmt
    if align or wrap:
        c.alignment = Alignment(horizontal=align, vertical="center", wrap_text=wrap)
    if border: c.border = BOX
    return c

def title_bar(ws, text, last_col):
    ws.merge_cells(f"A1:{last_col}1")
    put(ws, "A1", text, font=TITLE_F, fill=TITLE_FIL, align="left")
    ws.row_dimensions[1].height = 26

def section(ws, row, text, last_col="C"):
    ws.merge_cells(f"A{row}:{last_col}{row}")
    put(ws, f"A{row}", text, font=SEC_F, fill=SEC_FIL, align="left")

wb = Workbook()

# ============================================================ 1. START HERE
ws = wb.active
ws.title = "Start Here"
ws.sheet_view.showGridLines = False
title_bar(ws, "WEDDING PHOTOGRAPHY PROFIT MODEL", "F")
ws.column_dimensions["A"].width = 3
ws.column_dimensions["B"].width = 30
ws.column_dimensions["C"].width = 95

rows = [
    ("h", "HOW THIS WORKBOOK FITS TOGETHER", ""),
    ("t", "1. Assumptions", "Every rate lives here — associate hourly pay, editing cost per image, overhead, tax rates, package prices. Change a number here and all four other tabs update."),
    ("t", "2. Wedding Log", "One row per wedding. Type in the yellow cells; every cost, margin and tax figure calculates itself. Two example rows are filled in — overwrite them with real weddings."),
    ("t", "3. Year Summary", "Associate vs. your own weddings side by side, a full cost breakdown, and the tax block: self-employment tax and income tax modeled separately, ending in real take-home."),
    ("t", "4. Package Economics", "What each package tier actually earns after associate pay, editing, fees and overhead. Use it to price and to decide which tiers are worth selling."),
    ("s", "", ""),
    ("h", "COLOR LEGEND", ""),
    ("b", "Blue text on yellow", "An input — type your own number here. These are the only cells you need to touch."),
    ("g", "Green text", "Pulls a default from the Assumptions tab. Safe to type over on any single wedding without breaking anything."),
    ("k", "Black text", "A formula. Leave it alone unless you want to change how the math works."),
    ("s", "", ""),
    ("h", "HOW TO USE IT EACH WEEK", ""),
    ("t", "Book a wedding", "Add a row to Wedding Log: date, couple, Associate or Owner, package price. That alone gives you a revenue figure."),
    ("t", "After the wedding", "Fill in associate hours, second shooter hours, images delivered, travel and any album cost. Net profit and your tax reserve appear instantly."),
    ("t", "Every quarter", "Open Year Summary and read the recommended quarterly estimated payment. Move that amount to a separate tax account."),
    ("t", "Before you re-price", "Open Package Economics. If a tier nets less per hour than the tier below it, that tier is a pricing problem, not a sales problem."),
    ("s", "", ""),
    ("h", "IMPORTANT CAVEATS", ""),
    ("t", "Gross vs. net", "Gross Profit in the log is revenue minus that wedding's direct costs. Net Profit also subtracts a share of your annual overhead, spread across the number of weddings you expect this year (set that count on Assumptions)."),
    ("t", "The tax numbers are estimates", "This models self-employment tax plus a blended federal and state income tax rate on business profit alone. It does not know about a spouse's income, itemized deductions, credits, or the QBI phase-outs above the income thresholds. Treat it as a reserve target, not a return — confirm with your CPA."),
    ("t", "Update annually", "The Social Security wage base changes every January, and your effective tax rate changes as income grows. Both are inputs on the Assumptions tab."),
    ("t", "Sales tax not included", "Utah taxes tangible goods like albums and prints. If you sell products, track that separately — it is not your money and it is not in this model."),
]
r = 3
for kind, label, text in rows:
    if kind == "s":
        r += 1; continue
    if kind == "h":
        section(ws, r, label, "C")
    else:
        color = {"b": BLUE, "g": GREEN, "k": BLACK, "t": NAVY}[kind]
        put(ws, f"B{r}", label, font=f(10, True, color), align="left")
        if kind == "b":
            ws[f"B{r}"].fill = IN_FIL
        put(ws, f"C{r}", text, font=f(10), align="left", wrap=True)
        ws.row_dimensions[r].height = 30 if len(text) > 105 else 16
    r += 1

# =========================================================== 2. ASSUMPTIONS
aw = wb.create_sheet("Assumptions")
aw.sheet_view.showGridLines = False
title_bar(aw, "ASSUMPTIONS & INPUTS  —  change these, everything else follows", "C")
aw.column_dimensions["A"].width = 44
aw.column_dimensions["B"].width = 14
aw.column_dimensions["C"].width = 62

def inp(row, label, value, fmt, note=""):
    put(aw, f"A{row}", label, align="left")
    put(aw, f"B{row}", value, font=f(10, True, BLUE), fill=IN_FIL, fmt=fmt, align="right", border=True)
    if note: put(aw, f"C{row}", note, font=NOTE_F, align="left")

def calc(row, label, formula, fmt, note="", bold=True):
    put(aw, f"A{row}", label, font=f(10, bold), align="left")
    put(aw, f"B{row}", formula, font=f(10, bold), fmt=fmt, align="right", border=True)
    if note: put(aw, f"C{row}", note, font=NOTE_F, align="left")

put(aw, "A2", "Yellow cells are yours to edit. Everything in this workbook references them — never retype a rate anywhere else.", font=NOTE_F, align="left")

section(aw, 4, "ASSOCIATE & SECOND SHOOTER PAY")
inp(5,  "Associate hourly rate ($/hr)", 75, MONEY2, "Default rate. Override per wedding in the log if a shooter is paid differently.")
inp(6,  "Typical coverage hours per wedding", 8, HRS, "Used by Package Economics to model a standard day.")
inp(7,  "Second shooter hourly rate ($/hr)", 45, MONEY2, "")
inp(8,  "Typical second shooter hours", 8, HRS, "Set to 0 if second shooters are not standard.")

section(aw, 10, "PHOTO EDITING")
inp(11, "Editor rate per image", 0.55, MONEY2, "What you pay your editor for each delivered image.")
inp(12, "Typical images delivered per wedding", 700, NUM, "Used by Package Economics.")
inp(13, "Culling / prep flat fee per wedding", 0, MONEY, "Any fixed fee on top of per-image pricing. Applied only when images > 0.")

section(aw, 15, "PER-WEDDING OTHER COSTS")
inp(16, "Payment processing rate (% of revenue)", 0.029, PCT, "Card and ACH fees. ~2.9% for Stripe/Square/HoneyBook card payments.")
inp(17, "Gallery hosting & delivery per wedding", 15, MONEY, "Pixieset / Pic-Time / ShootProof cost attributable to one wedding.")
inp(18, "Typical travel & lodging per wedding", 0, MONEY, "Leave 0 and enter destination weddings individually in the log.")
inp(19, "Typical album / product COGS", 0, MONEY, "Only if an album is included in the package price.")

section(aw, 21, "ANNUAL BUSINESS OVERHEAD")
overhead = [
    ("Liability & equipment insurance", 900),
    ("Gear purchases, rentals & repairs", 3000),
    ("Software (Lightroom, CRM, galleries, storage)", 1200),
    ("Marketing & advertising", 2400),
    ("Website & domain", 300),
    ("Accounting, legal & business filings", 800),
    ("Education, workshops & associations", 600),
    ("Vehicle (not billed to a specific wedding)", 1200),
    ("Other overhead", 0),
]
for i, (label, val) in enumerate(overhead):
    inp(22 + i, label, val, MONEY, "")
calc(31, "TOTAL ANNUAL OVERHEAD", "=SUM(B22:B30)", MONEY, "Subtracted once, in full, on the Year Summary tab.")
aw["A31"].fill = TOT_FIL; aw["B31"].fill = TOT_FIL
inp(32, "Weddings you expect to shoot this year", 24, NUM, "Associate + your own combined. Drives the per-wedding overhead share below.")
calc(33, "Overhead allocated per wedding", "=IF(B32=0,0,B31/B32)", MONEY,
     "Total overhead / expected weddings. This is what makes Net Profit in the log honest.")

section(aw, 35, "TAXES  —  estimates for reserving cash, not tax advice")
inp(36, "Net earnings factor for SE tax", 0.9235, '0.0000',
    "IRS rule: 92.35% of net profit is subject to self-employment tax.")
inp(37, "Social Security tax rate", 0.124, PCT, "12.4%, applied only up to the wage base below.")
inp(38, "Medicare tax rate", 0.029, PCT, "2.9%, applied to all net earnings with no cap.")
inp(39, "Social Security wage base", 184500, MONEY,
    "PLACEHOLDER — the SSA resets this every January. Verify at ssa.gov and update.")
inp(40, "Federal effective income tax rate", 0.22, PCT,
    "Your blended rate, not your top bracket. Last year's total federal tax / taxable income is a good starting point.")
inp(41, "State income tax rate", 0.0455, PCT, "Utah's flat rate as of this build. Verify before you rely on it.")
inp(42, "QBI deduction rate (set 0 to turn off)", 0.20, PCT,
    "Sec. 199A pass-through deduction. Simplified here — real limits and phase-outs apply at higher incomes.")
inp(43, "Per-wedding tax reserve %", 0.30, PCT,
    "The simple set-aside used in the Wedding Log. Compare it to the true effective rate on Year Summary and tune it.")

section(aw, 45, "PACKAGE PRICING TIERS")
for col, head in (("A", "Tier name"), ("B", "Price"), ("C", "Who shoots it")):
    put(aw, f"{col}46", head, font=HDR_F, fill=HDR_FIL, align="center", border=True)
tiers = [
    ("Associate — Base",        3800, "Associate"),
    ("Associate — Classic",     4400, "Associate"),
    ("Associate — Signature",   5000, "Associate"),
    ("Associate — Full Day",    5500, "Associate"),
    ("Signature — Base",        6500, "Owner"),
    ("Signature — Classic",     7800, "Owner"),
    ("Signature — Premier",     9000, "Owner"),
    ("Signature — Legacy",     10500, "Owner"),
]
for i, (name, price, who) in enumerate(tiers):
    r = 47 + i
    put(aw, f"A{r}", name, font=f(10, True, BLUE), fill=IN_FIL, align="left", border=True)
    put(aw, f"B{r}", price, font=f(10, True, BLUE), fill=IN_FIL, fmt=MONEY, align="right", border=True)
    put(aw, f"C{r}", who, font=f(10, True, BLUE), fill=IN_FIL, align="center", border=True)
put(aw, "A56", "Rename tiers or change prices freely — the Package Economics tab reads straight from this table.",
    font=NOTE_F, align="left")

# Named shortcuts used throughout
A = "Assumptions!"
A_ASSOC_RATE = f"{A}$B$5";  A_COV_HRS = f"{A}$B$6"
A_2ND_RATE   = f"{A}$B$7";  A_2ND_HRS = f"{A}$B$8"
A_EDIT_RATE  = f"{A}$B$11"; A_IMAGES  = f"{A}$B$12"; A_CULL = f"{A}$B$13"
A_PROC       = f"{A}$B$16"; A_GALLERY = f"{A}$B$17"; A_TRAVEL = f"{A}$B$18"; A_COGS = f"{A}$B$19"
A_OH_TOTAL   = f"{A}$B$31"; A_OH_EACH = f"{A}$B$33"
A_SEFACTOR   = f"{A}$B$36"; A_SS = f"{A}$B$37"; A_MED = f"{A}$B$38"; A_WAGEBASE = f"{A}$B$39"
A_FED        = f"{A}$B$40"; A_STATE = f"{A}$B$41"; A_QBI = f"{A}$B$42"; A_RESERVE = f"{A}$B$43"

# =========================================================== 3. WEDDING LOG
lg = wb.create_sheet("Wedding Log")
lg.sheet_view.showGridLines = False
FIRST, LAST = 4, 103
cols = [
    ("Date",                 12, DATE,   "in"),
    ("Couple / Client",      24, None,   "in"),
    ("Type",                 12, None,   "in"),
    ("Package",              22, None,   "in"),
    ("Package Price",        13, MONEY,  "in"),
    ("Add-Ons",              11, MONEY,  "in"),
    ("Total Revenue",        13, MONEY,  "fx"),
    ("Assoc. Hours",         11, HRS,    "in"),
    ("Assoc. $/hr",          11, MONEY2, "link"),
    ("Associate Pay",        13, MONEY,  "fx"),
    ("2nd Shooter Hrs",      12, HRS,    "in"),
    ("2nd $/hr",             10, MONEY2, "link"),
    ("2nd Shooter Pay",      13, MONEY,  "fx"),
    ("Images Delivered",     13, NUM,    "in"),
    ("Edit $/Image",         11, MONEY2, "link"),
    ("Editing Cost",         12, MONEY,  "fx"),
    ("Album / Product COGS", 15, MONEY,  "in"),
    ("Travel & Lodging",     13, MONEY,  "in"),
    ("Processing Fees",      13, MONEY,  "fx"),
    ("Gallery / Delivery",   13, MONEY,  "fx"),
    ("Other Costs",          11, MONEY,  "in"),
    ("Total Direct Costs",   14, MONEY,  "fx"),
    ("Gross Profit",         13, MONEY,  "fx"),
    ("Gross Margin %",       12, PCT,    "fx"),
    ("Overhead Allocation",  15, MONEY,  "link"),
    ("Net Profit",           13, MONEY,  "fx"),
    ("Net Margin %",         11, PCT,    "fx"),
    ("My Hours",             10, HRS,    "in"),
    ("Net Profit / My Hour", 15, MONEY,  "fx"),
    ("Tax Reserve",          12, MONEY,  "fx"),
    ("Cash After Reserve",   15, MONEY,  "fx"),
]
NCOL = len(cols)
LASTL = get_column_letter(NCOL)
title_bar(lg, "WEDDING LOG  —  one row per wedding", LASTL)
put(lg, "A2", "Type in the yellow cells only. Green cells pull defaults from Assumptions — type over them for a one-off wedding. "
              "Rows 4 and 5 are examples: overwrite them.", font=NOTE_F, align="left")
lg.merge_cells(f"A2:{LASTL}2")

for i, (head, width, fmt, kind) in enumerate(cols, start=1):
    L = get_column_letter(i)
    lg.column_dimensions[L].width = width
    c = put(lg, f"{L}3", head, font=HDR_F, fill=HDR_FIL, align="center", border=True, wrap=True)
lg.row_dimensions[3].height = 30
lg.freeze_panes = "E4"

FX = {}
for r in range(FIRST, LAST + 1):
    FX[r] = {
        "G": f"=E{r}+F{r}",
        "I": f"={A_ASSOC_RATE}",
        "J": f"=H{r}*I{r}",
        "L": f"={A_2ND_RATE}",
        "M": f"=K{r}*L{r}",
        "O": f"={A_EDIT_RATE}",
        "P": f"=N{r}*O{r}+IF(N{r}>0,{A_CULL},0)",
        "S": f"=G{r}*{A_PROC}",
        "T": f"=IF(G{r}>0,{A_GALLERY},0)",
        "V": f"=SUM(J{r},M{r},P{r},Q{r},R{r},S{r},T{r},U{r})",
        "W": f"=G{r}-V{r}",
        "X": f'=IF(G{r}=0,"",W{r}/G{r})',
        "Y": f"=IF(G{r}>0,{A_OH_EACH},0)",
        "Z": f"=W{r}-Y{r}",
        "AA": f'=IF(G{r}=0,"",Z{r}/G{r})',
        "AC": f'=IF(AB{r}=0,"",Z{r}/AB{r})',
        "AD": f"=MAX(0,Z{r})*{A_RESERVE}",
        "AE": f"=Z{r}-AD{r}",
    }

EXAMPLES = {
    4: {"A": "2026-06-13", "B": "EXAMPLE — Rivera / Chen (overwrite)", "C": "Associate",
        "D": "Associate — Signature", "E": 5000, "F": 0, "H": 8, "K": 0, "N": 700,
        "Q": 0, "R": 0, "U": 0, "AB": 3},
    5: {"A": "2026-09-19", "B": "EXAMPLE — Whitaker / Nguyen (overwrite)", "C": "Owner",
        "D": "Signature — Premier", "E": 9000, "F": 750, "H": 0, "K": 8, "N": 900,
        "Q": 400, "R": 350, "U": 0, "AB": 22},
}

for r in range(FIRST, LAST + 1):
    ex = EXAMPLES.get(r, {})
    shade = EX_FIL if ex else None
    for i, (head, width, fmt, kind) in enumerate(cols, start=1):
        L = get_column_letter(i)
        cell = lg.cell(row=r, column=i)
        if kind == "in":
            cell.value = ex.get(L)
            cell.font = f(10, False, BLUE)
            cell.fill = shade or IN_FIL
        elif kind == "link":
            cell.value = FX[r][L]
            cell.font = f(10, False, GREEN)
            if shade: cell.fill = shade
        else:
            cell.value = FX[r][L]
            cell.font = f(10, False, BLACK)
            if shade: cell.fill = shade
        if fmt: cell.number_format = fmt
        cell.border = BOX
        cell.alignment = Alignment(horizontal="left" if i in (2, 4) else "center", vertical="center")

for r, ex in EXAMPLES.items():
    lg.cell(row=r, column=1).number_format = DATE

TOTR = LAST + 1
put(lg, f"A{TOTR}", "TOTALS", font=f(11, True), fill=TOT_FIL, align="left", border=True)
for i, (head, width, fmt, kind) in enumerate(cols, start=1):
    L = get_column_letter(i)
    if L == "A":
        continue
    cell = lg.cell(row=r if False else TOTR, column=i)
    cell.fill = TOT_FIL
    cell.border = BOX
    cell.font = f(10, True)
    cell.alignment = Alignment(horizontal="center", vertical="center")
    if fmt: cell.number_format = fmt
    if L in ("E","F","G","H","J","K","M","N","P","Q","R","S","T","U","V","W","Y","Z","AB","AD","AE"):
        cell.value = f"=SUM({L}{FIRST}:{L}{LAST})"
    elif L == "X":
        cell.value = f'=IF(G{TOTR}=0,"",W{TOTR}/G{TOTR})'
    elif L == "AA":
        cell.value = f'=IF(G{TOTR}=0,"",Z{TOTR}/G{TOTR})'
    elif L == "AC":
        cell.value = f'=IF(AB{TOTR}=0,"",Z{TOTR}/AB{TOTR})'
    elif L == "B":
        cell.value = f'=COUNTIF(C{FIRST}:C{LAST},"?*")&" weddings logged"'
        cell.alignment = Alignment(horizontal="left", vertical="center")
        cell.number_format = "General"

dv = DataValidation(type="list", formula1='"Associate,Owner"', allow_blank=True, showDropDown=False)
dv.prompt = "Associate = an associate shoots it. Owner = you shoot it."
dv.promptTitle = "Who shoots this wedding?"
lg.add_data_validation(dv)
dv.add(f"C{FIRST}:C{LAST}")

lg.auto_filter.ref = f"A3:{LASTL}{LAST}"

# ========================================================== 4. YEAR SUMMARY
ys = wb.create_sheet("Year Summary")
ys.sheet_view.showGridLines = False
title_bar(ys, "YEAR SUMMARY  —  where the money actually lands", "E")
for col, w in (("A", 46), ("B", 16), ("C", 16), ("D", 16), ("E", 56)):
    ys.column_dimensions[col].width = w

L_ = "'Wedding Log'!"
def rng(col):
    return f"{L_}${col}${FIRST}:${col}${LAST}"
TYPE_RNG = rng("C")

def sif(col, who):
    return f'=SUMIFS({rng(col)},{TYPE_RNG},"{who}")'
def sall(col):
    return f"=SUM({rng(col)})"

def lbl(row, text, bold=False, indent=0, note=""):
    c = put(ys, f"A{row}", text, font=f(10, bold), align="left")
    if indent: c.alignment = Alignment(horizontal="left", indent=indent, vertical="center")
    if note: put(ys, f"E{row}", note, font=NOTE_F, align="left")

def val(row, col, formula, fmt=MONEY, bold=False, fill=None):
    put(ys, f"{col}{row}", formula, font=f(10, bold), fmt=fmt, align="right", border=True, fill=fill)

put(ys, "A2", "Everything here reads the Wedding Log and Assumptions. Nothing on this tab needs to be typed.", font=NOTE_F, align="left")

section(ys, 4, "VOLUME, REVENUE & GROSS PROFIT BY BUSINESS LINE", "E")
for col, head in (("B", "Associate"), ("C", "My Own"), ("D", "Combined")):
    put(ys, f"{col}5", head, font=HDR_F, fill=HDR_FIL, align="center", border=True)
put(ys, "A5", "Metric", font=HDR_F, fill=HDR_FIL, align="left", border=True)
put(ys, "E5", "Notes", font=HDR_F, fill=HDR_FIL, align="left", border=True)

lbl(6, "Weddings booked", note="Counted from the Type column in the log.")
val(6, "B", f'=COUNTIFS({TYPE_RNG},"Associate")', NUM)
val(6, "C", f'=COUNTIFS({TYPE_RNG},"Owner")', NUM)
val(6, "D", "=B6+C6", NUM, bold=True)

lbl(7, "Total revenue")
val(7, "B", sif("G", "Associate")); val(7, "C", sif("G", "Owner")); val(7, "D", "=B7+C7", bold=True)

lbl(8, "Average revenue per wedding")
for col in "BCD":
    val(8, col, f'=IF({col}6=0,"",{col}7/{col}6)')

lbl(9, "Total direct costs")
val(9, "B", sif("V", "Associate")); val(9, "C", sif("V", "Owner")); val(9, "D", "=B9+C9", bold=True)

lbl(10, "Gross profit (before overhead)", bold=True)
val(10, "B", sif("W", "Associate"), bold=True); val(10, "C", sif("W", "Owner"), bold=True); val(10, "D", "=B10+C10", bold=True)

lbl(11, "Average gross profit per wedding")
for col in "BCD":
    val(11, col, f'=IF({col}6=0,"",{col}10/{col}6)')

lbl(12, "Gross margin %", note="Revenue minus that wedding's own costs. Overhead comes out below.")
for col in "BCD":
    val(12, col, f'=IF({col}7=0,"",{col}10/{col}7)', PCT)

lbl(13, "My hours worked")
val(13, "B", sif("AB", "Associate"), HRS); val(13, "C", sif("AB", "Owner"), HRS); val(13, "D", "=B13+C13", HRS, bold=True)

lbl(14, "Gross profit per hour of my time", bold=True,
    note="The number that tells you which line of business is really worth your day.")
for col in "BCD":
    val(14, col, f'=IF({col}13=0,"",{col}10/{col}13)', MONEY2, bold=True)

section(ys, 16, "DIRECT COST BREAKDOWN — ALL WEDDINGS", "E")
put(ys, "A17", "Cost", font=HDR_F, fill=HDR_FIL, align="left", border=True)
put(ys, "B17", "Amount", font=HDR_F, fill=HDR_FIL, align="center", border=True)
put(ys, "C17", "% of revenue", font=HDR_F, fill=HDR_FIL, align="center", border=True)
put(ys, "D17", "Per wedding", font=HDR_F, fill=HDR_FIL, align="center", border=True)
put(ys, "E17", "Notes", font=HDR_F, fill=HDR_FIL, align="left", border=True)

costs = [
    ("Associate photographer pay", "J", "Hours x rate, per wedding."),
    ("Second shooter pay", "M", ""),
    ("Photo editing", "P", "Images delivered x per-image rate."),
    ("Albums & product COGS", "Q", ""),
    ("Travel & lodging", "R", ""),
    ("Payment processing fees", "S", ""),
    ("Gallery & delivery", "T", ""),
    ("Other direct costs", "U", ""),
]
r = 18
for label, col, note in costs:
    lbl(r, label, indent=1, note=note)
    val(r, "B", sall(col))
    val(r, "C", f'=IF($D$7=0,"",B{r}/$D$7)', PCT)
    val(r, "D", f'=IF($D$6=0,"",B{r}/$D$6)')
    r += 1
lbl(r, "TOTAL DIRECT COSTS", bold=True)
val(r, "B", f"=SUM(B18:B{r-1})", bold=True, fill=TOT_FIL)
val(r, "C", f'=IF($D$7=0,"",B{r}/$D$7)', PCT, bold=True, fill=TOT_FIL)
val(r, "D", f'=IF($D$6=0,"",B{r}/$D$6)', bold=True, fill=TOT_FIL)
ys[f"A{r}"].fill = TOT_FIL
COSTTOT = r

section(ys, 28, "PROFIT, TAX & TAKE-HOME", "E")
lbl(29, "Gross profit — all weddings", bold=True)
val(29, "B", "=D10", bold=True)
put(ys, "E29", "From the block above.", font=NOTE_F, align="left")

lbl(30, "Less: annual business overhead")
val(30, "B", f"=-{A_OH_TOTAL}")
put(ys, "E30", "Insurance, gear, software, marketing and the rest — from Assumptions. Taken once here, in full.", font=NOTE_F, align="left")

lbl(31, "NET BUSINESS PROFIT", bold=True)
val(31, "B", "=B29+B30", bold=True, fill=TOT_FIL)
ys["A31"].fill = TOT_FIL
ys["B31"].border = Border(left=thin, right=thin, top=Side(style="thin", color="404040"), bottom=Side(style="double", color="404040"))
put(ys, "E31", "This is the figure the IRS cares about — Schedule C net profit.", font=NOTE_F, align="left")

lbl(33, "Self-employment tax", bold=True)
lbl(34, "Net earnings subject to SE tax", indent=1)
val(34, "B", f"=MAX(0,B31)*{A_SEFACTOR}")
put(ys, "E34", "92.35% of net profit, per IRS Schedule SE.", font=NOTE_F, align="left")
lbl(35, "Social Security portion", indent=1)
val(35, "B", f"=MIN(B34,{A_WAGEBASE})*{A_SS}")
put(ys, "E35", "12.4%, capped at the wage base on Assumptions.", font=NOTE_F, align="left")
lbl(36, "Medicare portion", indent=1)
val(36, "B", f"=B34*{A_MED}")
put(ys, "E36", "2.9%, uncapped.", font=NOTE_F, align="left")
lbl(37, "Total self-employment tax", bold=True)
val(37, "B", "=B35+B36", bold=True)

lbl(39, "Income tax", bold=True)
lbl(40, "Less: deductible half of SE tax", indent=1)
val(40, "B", "=-B37/2")
lbl(41, "Less: QBI deduction", indent=1)
val(41, "B", f"=-MAX(0,B31+B40)*{A_QBI}")
put(ys, "E41", "Simplified Sec. 199A. Real limits and phase-outs apply above the income thresholds — ask your CPA.", font=NOTE_F, align="left")
lbl(42, "Taxable business income", bold=True)
val(42, "B", "=MAX(0,B31+B40+B41)", bold=True)
put(ys, "E42", "Business income only. It ignores a spouse's W-2, itemized deductions and credits.", font=NOTE_F, align="left")
lbl(43, "Federal income tax", indent=1)
val(43, "B", f"=B42*{A_FED}")
lbl(44, "State income tax", indent=1)
val(44, "B", f"=B42*{A_STATE}")
lbl(45, "Total income tax", bold=True)
val(45, "B", "=B43+B44", bold=True)

lbl(47, "TOTAL ESTIMATED TAX", bold=True)
val(47, "B", "=B37+B45", bold=True, fill=TOT_FIL)
ys["A47"].fill = TOT_FIL
lbl(48, "Effective tax rate on net profit", bold=True)
val(48, "B", '=IF(B31<=0,"",B47/B31)', PCT, bold=True)
put(ys, "E48", f"Compare this to your per-wedding reserve % on Assumptions. If this is higher, raise the reserve.", font=NOTE_F, align="left")

lbl(50, "AFTER-TAX TAKE-HOME", bold=True)
val(50, "B", "=B31-B47", bold=True, fill=TOT_FIL)
ys["A50"].fill = TOT_FIL
ys["B50"].border = Border(left=thin, right=thin, top=Side(style="thin", color="404040"), bottom=Side(style="double", color="404040"))
lbl(51, "Take-home per wedding")
val(51, "B", '=IF($D$6=0,"",B50/$D$6)')
lbl(52, "Take-home per hour of my time")
val(52, "B", '=IF($D$13=0,"",B50/$D$13)', MONEY2)
lbl(53, "Recommended quarterly estimated payment", bold=True)
val(53, "B", "=B47/4", bold=True, fill=IN_FIL)
put(ys, "E53", "Move this to a separate tax account four times a year. Federal due dates are typically Apr 15, Jun 15, Sep 15 and Jan 15.", font=NOTE_F, align="left")

lbl(55, "Cash reserved by the log's simple 30% rule")
val(55, "B", sall("AD"))
lbl(56, "Gap vs. the modeled tax bill", bold=True)
val(56, "B", "=B55-B47", bold=True)
put(ys, "E56", "Negative means you are under-reserving per wedding. Raise the reserve % on Assumptions until this is slightly positive.", font=NOTE_F, align="left")

# ===================================================== 5. PACKAGE ECONOMICS
pe = wb.create_sheet("Package Economics")
pe.sheet_view.showGridLines = False
pcols = [
    ("Tier", 24, None, "link"),
    ("Who Shoots", 12, None, "link"),
    ("Price", 12, MONEY, "link"),
    ("Coverage Hrs", 12, HRS, "in"),
    ("Associate Pay", 13, MONEY, "fx"),
    ("2nd Shooter", 12, MONEY, "fx"),
    ("Editing Cost", 12, MONEY, "fx"),
    ("Processing", 11, MONEY, "fx"),
    ("Gallery", 10, MONEY, "fx"),
    ("Travel", 10, MONEY, "fx"),
    ("Album COGS", 12, MONEY, "fx"),
    ("Total Direct Cost", 15, MONEY, "fx"),
    ("Gross Profit", 13, MONEY, "fx"),
    ("Gross Margin %", 13, PCT, "fx"),
    ("Overhead Share", 13, MONEY, "link"),
    ("Net Profit", 13, MONEY, "fx"),
    ("Net Margin %", 12, PCT, "fx"),
    ("Est. Tax Reserve", 14, MONEY, "fx"),
    ("Cash After Tax", 14, MONEY, "fx"),
]
PL = get_column_letter(len(pcols))
title_bar(pe, "PACKAGE ECONOMICS  —  what each tier is actually worth", PL)
put(pe, "A2", "Modeled at a standard day using the defaults on Assumptions. Only Coverage Hrs is editable here — "
              "change a tier's name or price on the Assumptions tab.", font=NOTE_F, align="left")
pe.merge_cells(f"A2:{PL}2")

for i, (head, width, fmt, kind) in enumerate(pcols, start=1):
    L = get_column_letter(i)
    pe.column_dimensions[L].width = width
    put(pe, f"{L}3", head, font=HDR_F, fill=HDR_FIL, align="center", border=True, wrap=True)
pe.row_dimensions[3].height = 30
pe.freeze_panes = "D4"

PFIRST, PLAST = 4, 11
for idx in range(8):
    r = PFIRST + idx
    src = 47 + idx
    formulas = {
        "A": f"={A}A{src}",
        "B": f"={A}C{src}",
        "C": f"={A}B{src}",
        "D": f"={A_COV_HRS}",
        "E": f'=IF(B{r}="Associate",D{r}*{A_ASSOC_RATE},0)',
        "F": f"={A_2ND_HRS}*{A_2ND_RATE}",
        "G": f"={A_IMAGES}*{A_EDIT_RATE}+IF({A_IMAGES}>0,{A_CULL},0)",
        "H": f"=C{r}*{A_PROC}",
        "I": f"={A_GALLERY}",
        "J": f"={A_TRAVEL}",
        "K": f"={A_COGS}",
        "L": f"=SUM(E{r}:K{r})",
        "M": f"=C{r}-L{r}",
        "N": f'=IF(C{r}=0,"",M{r}/C{r})',
        "O": f"={A_OH_EACH}",
        "P": f"=M{r}-O{r}",
        "Q": f'=IF(C{r}=0,"",P{r}/C{r})',
        "R": f"=MAX(0,P{r})*{A_RESERVE}",
        "S": f"=P{r}-R{r}",
    }
    for i, (head, width, fmt, kind) in enumerate(pcols, start=1):
        L = get_column_letter(i)
        cell = pe.cell(row=r, column=i)
        if kind == "in":
            cell.value = 8
            cell.font = f(10, False, BLUE); cell.fill = IN_FIL
        else:
            cell.value = formulas[L]
            cell.font = f(10, False, GREEN if kind == "link" else BLACK)
        if fmt: cell.number_format = fmt
        cell.border = BOX
        cell.alignment = Alignment(horizontal="left" if i == 1 else "center", vertical="center")
    if idx == 3:
        for i in range(1, len(pcols) + 1):
            pe.cell(row=r, column=i).border = Border(left=thin, right=thin, top=thin,
                                                     bottom=Side(style="medium", color="404040"))

put(pe, f"A{PLAST+2}", "Reading this table", font=f(11, True, NAVY), align="left")
notes = [
    "Associate tiers carry associate pay; your own tiers do not, because you are the shooter — your cost there is time, not cash.",
    "Overhead Share spreads your fixed annual costs across the number of weddings you expect this year (Assumptions).",
    "Cash After Tax is what is genuinely yours from one wedding at that tier, after every cost and a tax reserve.",
    "If a higher tier does not add meaningfully more Cash After Tax than the tier below it, the pricing ladder is too flat — widen the gaps.",
]
for i, n in enumerate(notes):
    put(pe, f"A{PLAST+3+i}", "• " + n, font=NOTE_F, align="left")
    pe.merge_cells(f"A{PLAST+3+i}:{PL}{PLAST+3+i}")

wb.save(OUT)
print("wrote", OUT)
