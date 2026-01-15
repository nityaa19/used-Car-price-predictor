import pandas as pd
import joblib
import re
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestRegressor

# Load dataset
df = pd.read_csv("../data/cars.csv")

# -------------------------------
# CLEAN TARGET: AskPrice
# -------------------------------
# Remove currency symbol and commas
df["AskPrice"] = (
    df["AskPrice"]
    .str.replace("₹", "", regex=False)
    .str.replace(",", "", regex=False)
    .str.strip()
    .astype(float)
)

# -------------------------------
# CLEAN kmDriven
# -------------------------------
# -------------------------------
# CLEAN kmDriven (FINAL FIX)
# -------------------------------
df["kmDriven"] = (
    df["kmDriven"]
    .astype(str)
    .str.replace("km", "", regex=False)
    .str.replace(",", "", regex=False)
    .str.strip()
)

# Convert to numeric, invalid → NaN
df["kmDriven"] = pd.to_numeric(df["kmDriven"], errors="coerce")

# DROP rows where kmDriven is NaN
df = df.dropna(subset=["kmDriven"])

# Now safe to convert
df["kmDriven"] = df["kmDriven"].astype(int)



# -------------------------------
# DROP USELESS COLUMNS
# -------------------------------
df = df.drop(columns=["AdditionInfo", "PostedDate", "Age"])

# Drop missing values
df = df.dropna()

# -------------------------------
# TARGET & FEATURES
# -------------------------------
TARGET = "AskPrice"

X = df.drop(TARGET, axis=1)
y = df[TARGET]

# Categorical & numerical columns
cat_cols = X.select_dtypes(include="object").columns
num_cols = X.select_dtypes(exclude="object").columns

# -------------------------------
# PREPROCESSING
# -------------------------------
preprocessor = ColumnTransformer([
    ("num", StandardScaler(), num_cols),
    ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols)
])

# -------------------------------
# MODEL
# -------------------------------
model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

pipeline = Pipeline([
    ("preprocessor", preprocessor),
    ("model", model)
])

# Train
pipeline.fit(X, y)

# Save model
joblib.dump(pipeline, "model.pkl")

print("✅ Model trained successfully on new dataset")
