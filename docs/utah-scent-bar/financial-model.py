# Utah Event Scent Bar - financial model
# All figures in USD.

def money(x): return f"${x:,.0f}"

# ---------- 1. COGS PER GUEST ----------
# 10ml finished eau de parfum, 20% concentration
oil_ml        = 2.0 * 0.10    # 2ml oil @ $0.10/ml (perfume-grade skin-safe, bulk)
alcohol_ml    = 8.0 * 0.020   # 8ml perfumer's alcohol SDA-40B @ $0.02/ml bulk
bottle        = 1.15          # 10ml glass atomizer, 500+ qty
label         = 0.18          # waterproof custom label
carton        = 0.55          # kraft box / organza pouch
consumables   = 0.22          # blotters, pipettes, funnels, gloves, wipes
cogs_10ml = oil_ml + alcohol_ml + bottle + label + carton + consumables

# 5ml rollerball variant (smaller/lower tier)
cogs_5ml = 1.0*0.10 + 4.0*0.020 + 0.72 + 0.18 + 0.35 + 0.22

print("=== COGS PER GUEST ===")
print(f"  10ml atomizer : ${cogs_10ml:.2f}")
print(f"  5ml rollerball: ${cogs_5ml:.2f}")

# ---------- 2. PACKAGES ----------
# (name, price, guests_included, bottle_cogs, attendants, event_hours)
PACKAGES = [
    ("Discovery Bar  (<=40 guests, 5ml)",    850, 40,  cogs_5ml,  1, 2.5),
    ("Signature Bar  (<=100 guests, 10ml)", 1650, 100, cogs_10ml, 2, 3.0),
    ("Grand Bar      (<=200 guests, 10ml)", 2750, 200, cogs_10ml, 3, 4.0),
    ("Brand Activation (corporate)",        3800, 200, cogs_10ml, 3, 5.0),
]

WAGE = 22.0          # attendant hourly, Utah event staff
OVERHEAD_HRS = 3.0   # load-in, travel, setup, teardown per attendant
TRAVEL = 45.0        # avg fuel/mileage per event within Wasatch Front

print("\n=== UNIT ECONOMICS PER EVENT ===")
print(f"{'Package':<38}{'Price':>8}{'COGS':>8}{'Labor':>8}{'Trav':>7}{'GP':>9}{'GM%':>7}")
contrib = {}
for name, price, guests, unit, staff, hrs in PACKAGES:
    c   = unit * guests
    lab = staff * (hrs + OVERHEAD_HRS) * WAGE
    gp  = price - c - lab - TRAVEL
    contrib[name] = gp
    print(f"{name:<38}{money(price):>8}{money(c):>8}{money(lab):>8}{money(TRAVEL):>7}{money(gp):>9}{gp/price*100:>6.0f}%")

# ---------- 3. STARTUP COSTS ----------
LEAN = {
    "Modular tabletop bar + linens + signage":      1400,
    "Fragrance library (24 notes, bulk)":            1150,
    "Perfumer's alcohol + blending supplies":         480,
    "Bottles/labels/packaging (400 units)":           880,
    "Display: trays, blotter stands, apothecary jars":650,
    "Scales, pipettes, funnels, decanting kit":       320,
    "Brand identity + logo + label design":           900,
    "Website (Squarespace/Shopify build)":            750,
    "Photography: styled shoot for portfolio":       1200,
    "LLC ($59) + SLC license ($100) + EIN":           159,
    "Insurance: annual GL prepay":                    520,
    "Sample/demo kits for venue outreach":            450,
    "Launch marketing + bridal show booth":          1500,
    "Working capital buffer":                        2000,
}
RECOMMENDED = {
    "Custom modular bar (3-piece, flight-cased)":    6500,
    "Fragrance library (36 notes, premium bulk)":    2400,
    "Perfumer's alcohol + blending supplies":         850,
    "Bottles/labels/packaging (900 units)":          1950,
    "Display, apothecary vessels, brass fixtures":   1600,
    "Lighting, rug, florals, backdrop":              1250,
    "Lab equipment: scales, burettes, decanting":     700,
    "Enclosed 5x8 cargo trailer (used)":             3800,
    "Brand identity + full label system":            2200,
    "Website + booking flow + CRM setup":            1800,
    "Photography + video: two styled shoots":        3000,
    "LLC + license + EIN + trademark filing":         509,
    "Insurance: annual GL prepay":                    620,
    "Sample/demo kits for venue + planner outreach":  900,
    "Launch marketing + 2 bridal shows":             3200,
    "Working capital buffer":                        4000,
}
PREMIUM = {
    "Custom towable bar trailer (built out)":       34000,
    "Tow-capable vehicle upgrade (down payment)":    4500,
    "Fragrance library (48 notes, premium)":         3600,
    "Perfumer's alcohol + blending supplies":        1200,
    "Bottles/labels/packaging (2,000 units)":        4100,
    "Display, vessels, custom millwork":             3200,
    "Lighting, generator, climate control":          2400,
    "Lab equipment + second blending station":       1500,
    "Brand identity + packaging system":             4500,
    "Website + booking + CRM + automation":          3500,
    "Photography + video production":                6000,
    "LLC + license + EIN + trademark":                509,
    "Insurance: annual GL + inland marine + auto":   1900,
    "Sample/demo kits + planner gifting":            1800,
    "Launch marketing + 4 bridal shows":             7000,
    "Working capital buffer":                       10000,
}
print("\n=== STARTUP COSTS ===")
for label_, d in [("LEAN", LEAN), ("RECOMMENDED", RECOMMENDED), ("PREMIUM", PREMIUM)]:
    print(f"  {label_:<12} {money(sum(d.values()))}")

# ---------- 4. RECURRING MONTHLY ----------
MONTHLY = {
    "General liability insurance ($1M/$2M)":        52,
    "The Knot + WeddingWire (Utah market)":        275,
    "Climate-controlled storage 10x15 (SLC)":      155,
    "Website/Shopify + domain + email":             68,
    "CRM (HoneyBook/Dubsado)":                      45,
    "Bookkeeping / accounting":                    185,
    "Phone, Canva, design + scheduling tools":      62,
    "Paid social (Meta/IG) + local SEO":           350,
    "Vehicle payment/maintenance reserve":         185,
    "Trailer registration, licenses (amortized)":   22,
    "Misc / contingency":                          100,
}
fixed_monthly = sum(MONTHLY.values())
print("\n=== RECURRING MONTHLY (FIXED) ===")
for k, v in MONTHLY.items():
    print(f"  {k:<45}{money(v):>8}")
print(f"  {'TOTAL FIXED / MONTH':<45}{money(fixed_monthly):>8}")
print(f"  {'TOTAL FIXED / YEAR':<45}{money(fixed_monthly*12):>8}")

# ---------- 5. BREAKEVEN ----------
print("\n=== BREAKEVEN (events/month to cover fixed costs) ===")
for name, price, guests, unit, staff, hrs in PACKAGES:
    print(f"  {name:<38} {fixed_monthly/contrib[name]:>5.2f} events/mo")

# ---------- 6. YEAR 1 & YEAR 2 SEASONAL P&L ----------
MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
# Utah season: peak mid-May..mid-Oct, Sep busiest. Feb = Silicon Slopes Summit + Valentine's.
# Dec = corporate holiday parties.
Y1 = [1, 2, 1, 2, 3, 4, 3, 4, 5, 4, 2, 3]   # 34 events
Y2 = [2, 4, 3, 4, 6, 8, 6, 8, 9, 7, 4, 5]   # 66 events

# Revenue mix assumption by event (blended average deal size and margin)
MIX = [(0.30, "Discovery"), (0.40, "Signature"), (0.20, "Grand"), (0.10, "Corporate")]
blend_price   = sum(w * PACKAGES[i][1] for i, (w, _) in enumerate(MIX))
blend_contrib = sum(w * contrib[PACKAGES[i][0]] for i, (w, _) in enumerate(MIX))
print(f"\n=== BLENDED DEAL ===")
print(f"  Blended avg booking value : {money(blend_price)}")
print(f"  Blended contribution/event: {money(blend_contrib)}  ({blend_contrib/blend_price*100:.0f}%)")

for yr, sched in [("YEAR 1", Y1), ("YEAR 2", Y2)]:
    print(f"\n=== {yr} P&L ===")
    print(f"{'Mo':<5}{'Evt':>4}{'Revenue':>10}{'VarCost':>10}{'Fixed':>8}{'Net':>10}{'Cum':>11}")
    cum = 0; tr = 0; tn = 0
    for m, n in zip(MONTHS, sched):
        rev = n * blend_price
        var = n * (blend_price - blend_contrib)
        net = rev - var - fixed_monthly
        cum += net; tr += rev; tn += net
        print(f"{m:<5}{n:>4}{money(rev):>10}{money(var):>10}{money(fixed_monthly):>8}{money(net):>10}{money(cum):>11}")
    print(f"{'TOT':<5}{sum(sched):>4}{money(tr):>10}{'':>10}{money(fixed_monthly*12):>8}{money(tn):>10}")
    print(f"  Net margin: {tn/tr*100:.1f}%   |  Owner pay + reinvest pool: {money(tn)}")

# ---------- 7. PAYBACK ----------
print("\n=== PAYBACK ON RECOMMENDED BUILD ===")
rec = sum(RECOMMENDED.values())
y1_net = sum(Y1) * blend_contrib - fixed_monthly * 12
y2_net = sum(Y2) * blend_contrib - fixed_monthly * 12
print(f"  Recommended startup : {money(rec)}")
print(f"  Year 1 net          : {money(y1_net)}")
print(f"  Year 2 net          : {money(y2_net)}")
print(f"  Cumulative by Y2    : {money(y1_net + y2_net)}")
print(f"  Payback             : {'within Year 1' if y1_net>=rec else f'Year 2, month ~{12 + (rec-y1_net)/(y2_net/12):.0f}'}")

# ---------- 8. MARKET SIZING ----------
print("\n=== UTAH MARKET SIZING ===")
weddings = 40455
for pen, lbl in [(0.001,"0.1%"), (0.0025,"0.25%"), (0.005,"0.5%"), (0.01,"1.0%")]:
    n = weddings * pen
    print(f"  {lbl:>5} of UT weddings = {n:>6.0f} events -> {money(n*blend_price):>12} revenue")
