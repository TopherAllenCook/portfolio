# Wedding Photography Profit Model

A five-tab spreadsheet model for the wedding photography business: associate-shot
packages ($3,800–$5,500) and owner-shot packages ($6,500–$10,500).

## Tabs

| Tab | Purpose |
|---|---|
| **Start Here** | Color legend, weekly workflow, and the model's caveats. |
| **Assumptions** | Every rate in one place — associate hourly pay, editor per-image rate, annual overhead, tax rates, package tiers. |
| **Wedding Log** | 100 pre-formulated rows, one per wedding. Direct costs, gross/net margin, and a tax reserve compute per row. |
| **Year Summary** | Associate vs. owner side by side, full cost breakdown, and a self-employment + income tax block ending in take-home. |
| **Package Economics** | Modeled profit for each of the 8 package tiers at a standard day. |

## Cost model

Per wedding: associate pay (hours x rate) + second shooter + editing (images x
per-image rate) + album COGS + travel + payment processing + gallery delivery +
other. Overhead is allocated per wedding as `total annual overhead / expected
weddings`, and also subtracted once in full on the Year Summary.

## Tax model

Self-employment tax and income tax are modeled separately:

1. Net earnings = net profit x 92.35%
2. SE tax = Social Security (12.4%, capped at the wage base) + Medicare (2.9%, uncapped)
3. Taxable income = net profit - half of SE tax - QBI deduction
4. Income tax = taxable income x (federal effective rate + state rate)

Estimates for reserving cash, not tax advice. The Social Security wage base is a
placeholder input that must be verified at ssa.gov each January.

## Rebuilding

```bash
pip install openpyxl
python3 build_sheet.py
python3 /root/.claude/skills/synced/xlsx/scripts/recalc.py wedding-photography-profit-model.xlsx 300
```

Requires `libreoffice-calc` for the recalculation step.

## Single-tab Google Sheets version

`build_single_tab.py` flattens the whole model onto one sheet and emits:

- `model_upload.csv` — uploaded to Google Drive, where Sheets parses the
  `=` cells as live formulas. This is the only format that survives the
  Drive connector, which accepts inline text but not binary uploads.
- `model_single_tab.xlsx` — used purely to recalculate and prove every
  formula reference resolves correctly before upload.

Layout: assumptions in rows 5-39, package economics 43-50, wedding log
54-78 (totals on 79), year summary and tax block 83-123. All formulas
reference cells on the same sheet, so there are no cross-tab links.

Verified: 566 formulas recalculate clean, and 30 computed values match
the five-tab workbook exactly.
