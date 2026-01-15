from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
from datetime import datetime

app = Flask(__name__)
CORS(app)

model = joblib.load("../model/model.pkl")

@app.route("/")
def home():
    return "Car Price Prediction API is running"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    df = pd.DataFrame([data])

    # Base prediction
    prediction = model.predict(df)[0]

    # -----------------------------
    # AGE-BASED DEPRECIATION RULE
    # -----------------------------
    current_year = datetime.now().year
    car_year = int(df["Year"].iloc[0])
    age = current_year - car_year

    if age > 10:
        prediction *= 0.75   # 25% decrease
    elif age > 5:
        prediction *= 0.90   # 10% decrease

    return jsonify({
        "predicted_price": round(float(prediction), 2)
    })

if __name__ == "__main__":
    app.run(debug=True)
