"""Build the single-tab Google Sheets version of the profit model.

Emits model_single_tab.csv (for upload to Drive) and a matching .xlsx used
only to prove every formula reference resolves to the right cell.
"""
import csv, os, re
from openpyxl import Workbook

HERE = os.path.dirname(os.path.abspath(__file__))
LOG_FIRST, LOG_ROWS = 54, 25
LOG_LAST = LOG_FIRST + LOG_ROWS - 1          # 78
TOT = LOG_LAST + 1                            # 79

rows = {}                                     # row_number -> list of cell values
def put(r, vals): rows[r] = vals

put(1, ["WEDDING PHOTOGRAPHY PROFIT MODEL"])
put(2, ["Edit only column B in the ASSUMPTIONS block (rows 5-39) and the white input columns in the WEDDING LOG. Everything else is a formula."])

put(4, ["ASSUMPTIONS", "Value", "Notes"])
A = [
    (5,  "Associate hourly rate ($/hr)", 75, "What you pay an associate per hour"),
    (6,  "Typical coverage hours per wedding", 8, "A standard wedding day"),
    (7,  "Second shooter hourly rate ($/hr)", 45, ""),
    (8,  "Typical second shooter hours", 8, "Set to 0 if not standard"),
    (9,  "Editor rate per image", 0.55, "Paid per delivered image"),
    (10, "Typical images delivered per wedding", 700, ""),
    (11, "Culling / prep flat fee per wedding", 0, "Fixed fee on top of per-image pricing"),
    (12, "Payment processing rate", "2.9%", "Card fees on collected revenue"),
    (13, "Gallery hosting & delivery per wedding", 15, ""),
    (14, "Typical travel & lodging per wedding", 0, "Enter destination weddings individually"),
    (15, "Typical album / product COGS", 0, ""),
]
for r, label, val, note in A: put(r, [label, val, note])

put(17, ["ANNUAL OVERHEAD"])
OH = [
    (18, "Liability & equipment insurance", 900),
    (19, "Gear purchases / rentals / repairs", 3000),
    (20, "Software (Lightroom / CRM / galleries / storage)", 1200),
    (21, "Marketing & advertising", 2400),
    (22, "Website & domain", 300),
    (23, "Accounting / legal / business filings", 800),
    (24, "Education / workshops / associations", 600),
    (25, "Vehicle (not billed to a specific wedding)", 1200),
    (26, "Other overhead", 0),
]
for r, label, val in OH: put(r, [label, val])
put(27, ["TOTAL ANNUAL OVERHEAD", "=SUM(B18:B26)"])
put(28, ["Weddings you expect to shoot this year", 24, "Associate + your own combined"])
put(29, ["Overhead allocated per wedding", "=IF(B28=0,0,B27/B28)", "Total overhead / expected weddings"])

put(31, ["TAXES", "", "Estimates for reserving cash - not tax advice"])
TX = [
    (32, "Net earnings factor for SE tax", 0.9235, "IRS: 92.35% of net profit is subject to SE tax"),
    (33, "Social Security tax rate", "12.4%", "Capped at the wage base below"),
    (34, "Medicare tax rate", "2.9%", "Uncapped"),
    (35, "Social Security wage base", 184500, "PLACEHOLDER - verify at ssa.gov each January"),
    (36, "Federal effective income tax rate", "22%", "Your blended rate, not your top bracket"),
    (37, "State income tax rate", "4.55%", "Utah flat rate - verify"),
    (38, "QBI deduction rate (0 to turn off)", "20%", "Simplified Sec. 199A"),
    (39, "Per-wedding tax reserve %", "30%", "Compare to the effective rate in the summary"),
]
for r, label, val, note in TX: put(r, [label, val, note])

# ---------------------------------------------------------------- packages
put(41, ["PACKAGE ECONOMICS", "Modeled at a standard day using the assumptions above. Edit tier names and prices in columns A-C."])
put(42, ["Tier", "Who Shoots", "Price", "Coverage Hrs", "Associate Pay", "2nd Shooter",
         "Editing", "Processing", "Gallery", "Travel", "Album COGS", "Total Direct Cost",
         "Gross Profit", "Gross Margin %", "Overhead Share", "Net Profit", "Net Margin %",
         "Tax Reserve", "Cash After Tax"])
TIERS = [("Associate - Base",3800,"Associate"), ("Associate - Classic",4400,"Associate"),
         ("Associate - Signature",5000,"Associate"), ("Associate - Full Day",5500,"Associate"),
         ("Signature - Base",6500,"Owner"), ("Signature - Classic",7800,"Owner"),
         ("Signature - Premier",9000,"Owner"), ("Signature - Legacy",10500,"Owner")]
for i, (name, price, who) in enumerate(TIERS):
    r = 43 + i
    put(r, [name, who, price, "=$B$6",
        f'=IF(B{r}="Associate",D{r}*$B$5,0)', "=$B$8*$B$7", "=$B$10*$B$9+IF($B$10>0,$B$11,0)",
        f"=C{r}*$B$12", "=$B$13", "=$B$14", "=$B$15",
        f"=SUM(E{r}:K{r})", f"=C{r}-L{r}", f'=IF(C{r}=0,"",M{r}/C{r})', "=$B$29",
        f"=M{r}-O{r}", f'=IF(C{r}=0,"",P{r}/C{r})', f"=MAX(0,P{r})*$B$39", f"=P{r}-R{r}"])

# ------------------------------------------------------------- wedding log
put(52, ["WEDDING LOG", "Type in Date, Couple, Type, Package Price, Add-Ons, Assoc Hours, 2nd Hrs, Images, Album, Travel and My Hours. The rest calculates. Rows 54-55 are examples - overwrite them."])
put(53, ["Date","Couple / Client","Type","Package Price","Add-Ons","Total Revenue",
         "Assoc Hours","Associate Pay","2nd Shooter Hrs","2nd Shooter Pay","Images Delivered",
         "Editing Cost","Album / Product COGS","Travel & Lodging","Processing Fees",
         "Gallery / Delivery","Total Direct Costs","Gross Profit","Gross Margin %",
         "Overhead Share","Net Profit","My Hours","Net Profit / My Hour","Tax Reserve",
         "Cash After Reserve"])

EX = {54: ["2026-06-13","EXAMPLE - Rivera / Chen (overwrite)","Associate",5000,0,None,8,None,0,None,700,None,0,0,None,None,None,None,None,None,None,3],
      55: ["2026-09-19","EXAMPLE - Whitaker / Nguyen (overwrite)","Owner",9000,750,None,0,None,8,None,900,None,400,350,None,None,None,None,None,None,None,22]}
for r in range(LOG_FIRST, LOG_LAST + 1):
    e = EX.get(r, [None]*22)
    put(r, [e[0], e[1], e[2], e[3], e[4],
        f"=D{r}+E{r}",                                   # F revenue
        e[6], f"=G{r}*$B$5",                             # G hrs, H assoc pay
        e[8], f"=I{r}*$B$7",                             # I hrs, J 2nd pay
        e[10], f"=K{r}*$B$9+IF(K{r}>0,$B$11,0)",         # K images, L editing
        e[12], e[13],                                     # M album, N travel
        f"=F{r}*$B$12", f"=IF(F{r}>0,$B$13,0)",          # O processing, P gallery
        f"=SUM(H{r},J{r},L{r},M{r},N{r},O{r},P{r})",     # Q total direct
        f"=F{r}-Q{r}", f'=IF(F{r}=0,"",R{r}/F{r})',      # R gross, S margin
        f"=IF(F{r}>0,$B$29,0)", f"=R{r}-T{r}",           # T overhead, U net
        e[21], f'=IF(V{r}=0,"",U{r}/V{r})',              # V my hrs, W per hour
        f"=MAX(0,U{r})*$B$39", f"=U{r}-X{r}"])           # X reserve, Y cash

tot = ["TOTALS", f'=COUNTIF(C{LOG_FIRST}:C{LOG_LAST},"?*")&" weddings"', "", ]
for col in "DEF": tot.append(f"=SUM({col}{LOG_FIRST}:{col}{LOG_LAST})")
for col in "GHIJKLMNOPQR": tot.append(f"=SUM({col}{LOG_FIRST}:{col}{LOG_LAST})")
tot.append(f'=IF(F{TOT}=0,"",R{TOT}/F{TOT})')            # S
for col in "TU": tot.append(f"=SUM({col}{LOG_FIRST}:{col}{LOG_LAST})")
tot.append(f"=SUM(V{LOG_FIRST}:V{LOG_LAST})")            # V
tot.append(f'=IF(V{TOT}=0,"",U{TOT}/V{TOT})')            # W
for col in "XY": tot.append(f"=SUM({col}{LOG_FIRST}:{col}{LOG_LAST})")
put(TOT, tot)

# ----------------------------------------------------------- year summary
F, L = LOG_FIRST, LOG_LAST
def sif(col, who): return f'=SUMIF($C${F}:$C${L},"{who}",${col}${F}:${col}${L})'
put(81, ["YEAR SUMMARY", "Reads the wedding log above. Nothing here needs typing."])
put(82, ["Metric", "Associate", "My Own", "Combined"])
put(83, ["Weddings booked", f'=COUNTIF($C${F}:$C${L},"Associate")', f'=COUNTIF($C${F}:$C${L},"Owner")', "=B83+C83"])
put(84, ["Total revenue", sif("F","Associate"), sif("F","Owner"), "=B84+C84"])
put(85, ["Average revenue per wedding", '=IF(B83=0,"",B84/B83)', '=IF(C83=0,"",C84/C83)', '=IF(D83=0,"",D84/D83)'])
put(86, ["Total direct costs", sif("Q","Associate"), sif("Q","Owner"), "=B86+C86"])
put(87, ["Gross profit (before overhead)", sif("R","Associate"), sif("R","Owner"), "=B87+C87"])
put(88, ["Average gross profit per wedding", '=IF(B83=0,"",B87/B83)', '=IF(C83=0,"",C87/C83)', '=IF(D83=0,"",D87/D83)'])
put(89, ["Gross margin %", '=IF(B84=0,"",B87/B84)', '=IF(C84=0,"",C87/C84)', '=IF(D84=0,"",D87/D84)'])
put(90, ["My hours worked", sif("V","Associate"), sif("V","Owner"), "=B90+C90"])
put(91, ["Gross profit per hour of my time", '=IF(B90=0,"",B87/B90)', '=IF(C90=0,"",C87/C90)', '=IF(D90=0,"",D87/D90)'])

put(93, ["DIRECT COST BREAKDOWN", "Amount", "% of revenue"])
COSTS = [(94,"Associate photographer pay","H"),(95,"Second shooter pay","J"),(96,"Photo editing","L"),
         (97,"Albums & product COGS","M"),(98,"Travel & lodging","N"),(99,"Payment processing fees","O"),
         (100,"Gallery & delivery","P")]
for r, label, col in COSTS:
    put(r, [label, f"=SUM(${col}${F}:${col}${L})", f'=IF($D$84=0,"",B{r}/$D$84)'])
put(101, ["TOTAL DIRECT COSTS", "=SUM(B94:B100)", '=IF($D$84=0,"",B101/$D$84)'])

put(103, ["PROFIT & TAX"])
P = [(104,"Gross profit - all weddings","=D87",""),
     (105,"Less: annual business overhead","=-B27","Taken once here, in full"),
     (106,"NET BUSINESS PROFIT","=B104+B105","Schedule C net profit"),
     (107,"Net earnings subject to SE tax","=MAX(0,B106)*B32","92.35% of net profit"),
     (108,"  Social Security portion","=MIN(B107,B35)*B33","12.4%, capped at the wage base"),
     (109,"  Medicare portion","=B107*B34","2.9%, uncapped"),
     (110,"Total self-employment tax","=B108+B109",""),
     (111,"Less: deductible half of SE tax","=-B110/2",""),
     (112,"Less: QBI deduction","=-MAX(0,B106+B111)*B38","Simplified - real limits apply at higher incomes"),
     (113,"Taxable business income","=MAX(0,B106+B111+B112)","Business income only"),
     (114,"Federal income tax","=B113*B36",""),
     (115,"State income tax","=B113*B37",""),
     (116,"Total income tax","=B114+B115",""),
     (117,"TOTAL ESTIMATED TAX","=B110+B116",""),
     (118,"Effective tax rate on net profit",'=IF(B106<=0,"",B117/B106)',"Compare to your reserve % in B39"),
     (119,"AFTER-TAX TAKE-HOME","=B106-B117",""),
     (120,"Take-home per wedding",'=IF(D83=0,"",B119/D83)',""),
     (121,"Recommended quarterly estimated payment","=B117/4","Move this to a separate tax account 4x a year"),
     (122,"Cash reserved by the per-wedding rule",f"=SUM(X{F}:X{L})",""),
     (123,"Gap vs the modeled tax bill","=B122-B117","Negative means you are under-reserving - raise B39")]
for r, label, f_, note in P: put(r, [label, f_, note])

# ------------------------------------------------------------------ emit
last = max(rows)
width = max(len(v) for v in rows.values())
grid = [rows.get(r, []) for r in range(1, last + 1)]
grid = [row + [""] * (width - len(row)) for row in grid]
grid = [["" if c is None else c for c in row] for row in grid]

with open(os.path.join(HERE, "model_single_tab.csv"), "w", newline="") as fh:
    csv.writer(fh).writerows(grid)

wb = Workbook(); ws = wb.active; ws.title = "Profit Model"
for ri, row in enumerate(grid, start=1):
    for ci, val in enumerate(row, start=1):
        if val == "": continue
        if isinstance(val, str) and re.fullmatch(r"\d+(\.\d+)?%", val):
            ws.cell(row=ri, column=ci).value = float(val.rstrip("%")) / 100
        else:
            ws.cell(row=ri, column=ci).value = val
wb.save(os.path.join(HERE, "model_single_tab.xlsx"))
print("rows:", last, "cols:", width)
print("csv chars:", os.path.getsize(os.path.join(HERE, "model_single_tab.csv")))
