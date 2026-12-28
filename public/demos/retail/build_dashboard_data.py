"""Turns retail_sales.csv (from prepare_data.py) into the small data.json the page reads."""
import json
import pandas as pd

df = pd.read_csv("retail_sales.csv", parse_dates=["Order Date"])
df["Month"] = df["Order Date"].dt.strftime("%Y-%m")
countries = df.groupby("Country")["Revenue"].sum().sort_values(ascending=False).index.tolist()
segments = ["Champions", "Loyal", "Potential loyal", "New", "Needs attention", "At risk", "Lapsed", "No customer ID"]
months = sorted(df["Month"].unique())
products = df.groupby("Product")["Revenue"].sum().sort_values(ascending=False).index.tolist()
for column, names in [("Country", countries), ("Segment", segments), ("Month", months), ("Product", products)]:
    df[column] = df[column].map({name: i for i, name in enumerate(names)})

# An invoice has one country, customer and month here, so order counts can be added up.
sales = df.groupby(["Country", "Segment", "Month"]).agg(r=("Revenue", "sum"), o=("Invoice", "nunique")).reset_index()
items = df.groupby(["Country", "Segment", "Product"])["Revenue"].sum().reset_index()
# A few customers ordered from two countries, so the customer count for "all countries" is kept apart.
known = df.dropna(subset=["Customer ID"])
by_country = known.groupby(["Country", "Segment"])["Customer ID"].nunique().reset_index()
overall = known.groupby("Segment")["Customer ID"].nunique()

json.dump({
    "countries": countries, "segments": segments, "months": months, "products": products,
    "sales": [[int(a), int(b), int(c), round(r, 2), int(o)] for a, b, c, r, o in sales.values.tolist()],
    "items": [[int(a), int(b), int(c), round(r)] for a, b, c, r in items.values.tolist() if r >= 1],
    "customers": by_country.astype(int).values.tolist(),
    "allCustomers": [int(overall.get(i, 0)) for i in range(len(segments))],
}, open("data.json", "w"), separators=(",", ":"))
