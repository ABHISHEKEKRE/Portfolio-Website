"""Cleans the UCI Online Retail data and groups customers with RFM.

Run:  pip install pandas openpyxl
      python prepare_data.py "Online Retail.xlsx"
Makes retail_sales.csv (for Tableau) and customers.csv (one row per customer).
"""
import sys
import pandas as pd

raw = pd.read_excel(sys.argv[1], dtype={"InvoiceNo": str, "StockCode": str})
steps = [("Rows in the original file", len(raw))]

# 1. Remove exact duplicate rows.
df = raw.drop_duplicates().copy()
steps.append(("After removing duplicate rows", len(df)))

# 2. Split off cancellations: their invoice number starts with "C".
cancelled = df["InvoiceNo"].str.startswith("C")
returns, df = df[cancelled], df[~cancelled]
steps.append(("After removing cancellation rows", len(df)))

# 3. Remove stock adjustments and free items (no positive quantity or price).
df = df[(df["Quantity"] > 0) & (df["UnitPrice"] > 0)]
steps.append(("After removing zero or negative rows", len(df)))

# 4. Keep products only. Real product codes start with five digits;
#    the rest are postage, bank charges, fees and manual entries.
df = df[df["StockCode"].str.match(r"\d{5}")]
steps.append(("After removing postage, fees and manual entries", len(df)))

# 5. Remove a sale that was later cancelled in full: same customer, product,
#    quantity and price. Each cancellation removes one sale, the latest before it.
key = ["CustomerID", "StockCode", "Quantity", "UnitPrice"]
back = returns.dropna(subset=["CustomerID"]).assign(Quantity=lambda d: -d["Quantity"])
sales = {k: list(zip(g["InvoiceDate"], g.index))
         for k, g in df.dropna(subset=["CustomerID"]).sort_values("InvoiceDate").groupby(key)}
drop = []
for row in back.sort_values("InvoiceDate").itertuples():
    earlier = [s for s in sales.get((row.CustomerID, row.StockCode, row.Quantity, row.UnitPrice), [])
               if s[0] <= row.InvoiceDate]
    if earlier:
        sales[(row.CustomerID, row.StockCode, row.Quantity, row.UnitPrice)].remove(earlier[-1])
        drop.append(earlier[-1][1])
df = df.drop(index=drop)

# One more by hand: invoice 556444 (38,970) was reversed three minutes later by
# C556445, but the reversal was typed in as "Manual", so step 5 can't match it.
df = df[df["InvoiceNo"] != "556444"]
steps.append(("After removing sales that were cancelled in full", len(df)))

df["Revenue"] = (df["Quantity"] * df["UnitPrice"]).round(2)

# 6. RFM: one row per customer, measured on the day after the last sale.
today = pd.Timestamp("2011-12-10")
known = df.dropna(subset=["CustomerID"])
rfm = known.groupby("CustomerID").agg(
    LastOrder=("InvoiceDate", "max"), Orders=("InvoiceNo", "nunique"), Revenue=("Revenue", "sum"))
rfm["DaysSinceLastOrder"] = (today - rfm["LastOrder"].dt.normalize()).dt.days

# Scores run from 1 (weak) to 5 (strong). Recency and revenue are cut into five
# equal groups. Orders use fixed steps because so many customers ordered only once.
rfm["R"] = pd.qcut(rfm["DaysSinceLastOrder"], 5, labels=[5, 4, 3, 2, 1]).astype(int)
rfm["F"] = pd.cut(rfm["Orders"], [0, 1, 2, 4, 9, 10**6], labels=[1, 2, 3, 4, 5]).astype(int)
rfm["M"] = pd.qcut(rfm["Revenue"], 5, labels=[1, 2, 3, 4, 5]).astype(int)


def segment(c):
    if c.R >= 4:                      # ordered recently
        return {1: "New", 2: "Potential loyal", 3: "Loyal"}.get(c.F, "Champions")
    if c.R == 3:                      # going quiet
        return "Loyal" if c.F >= 3 else "Needs attention"
    return "At risk" if c.F >= 3 else "Lapsed"   # not seen for a long time


rfm["Segment"] = rfm.apply(segment, axis=1)

# 7. Save the files.
df["Segment"] = df["CustomerID"].map(rfm["Segment"]).fillna("No customer ID")
out = pd.DataFrame({
    "Order Date": df["InvoiceDate"].dt.strftime("%Y-%m-%d"), "Hour": df["InvoiceDate"].dt.hour,
    "Invoice": df["InvoiceNo"], "Product": df["Description"].str.strip(),
    "Country": df["Country"].replace({"EIRE": "Ireland", "RSA": "South Africa"}),
    "Customer ID": df["CustomerID"].astype("Int64"), "Segment": df["Segment"],
    "Quantity": df["Quantity"], "Revenue": df["Revenue"]})
out.to_csv("retail_sales.csv", index=False)
rfm.index = rfm.index.astype(int)
rfm["LastOrder"] = rfm["LastOrder"].dt.date
rfm["Revenue"] = rfm["Revenue"].round(2)
rfm.to_csv("customers.csv")

for name, n in steps:
    print(f"{n:>9,}  {name}")
print(f"\nRevenue {out['Revenue'].sum():,.0f} | orders {out['Invoice'].nunique():,} | customers {len(rfm):,}")
table = rfm.groupby("Segment").agg(Customers=("Orders", "size"), Revenue=("Revenue", "sum"),
                                   MedianDays=("DaysSinceLastOrder", "median"))
table["RevenueShare"] = (table["Revenue"] / table["Revenue"].sum() * 100).round(1)
print(table.sort_values("Revenue", ascending=False).round(0).to_string())
