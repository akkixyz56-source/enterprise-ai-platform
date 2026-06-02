from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Storage

prediction_history = []

# Request Model

class PredictionRequest(BaseModel):
    product_name: str
    sales_last_month: int

# Home API

@app.get("/")
def home():
    return {
        "message": "Enterprise AI Platform Running"
    }

# Prediction API

@app.post("/predict")
def predict(data: PredictionRequest):

    predicted_demand = int(
        data.sales_last_month * 1.2
    )

    # AI Risk Logic

    if predicted_demand > 8000:

        severity = "High"
        recommendation = (
            "Redistribute workload to backup facility"
        )
        alert = "Anomaly Detected"

    elif predicted_demand > 5000:

        severity = "Medium"
        recommendation = (
            "Increase warehouse stock planning"
        )
        alert = "Demand Spike"

    else:

        severity = "Low"
        recommendation = (
            "Operations Normal"
        )
        alert = "Stable"

    result = {
        "product": data.product_name,
        "predicted_demand": predicted_demand,
        "severity": severity,
        "recommendation": recommendation,
        "alert": alert
    }

    prediction_history.append({
        "product_name": data.product_name,
        "predicted_demand": predicted_demand
    })

    return result

# Dashboard API

@app.get("/dashboard")
def dashboard():

    total_predictions = len(prediction_history)

    if total_predictions == 0:

        average_demand = 0

    else:

        average_demand = sum(
            item["predicted_demand"]
            for item in prediction_history
        ) / total_predictions

    if average_demand > 7000:

        system_health = "Critical"
        business_status = (
            "High operational pressure"
        )

    elif average_demand > 4000:

        system_health = "Warning"
        business_status = (
            "Demand increasing rapidly"
        )

    else:

        system_health = "Stable"
        business_status = (
            "Operations normal"
        )

    return {
        "system_health": system_health,
        "business_status": business_status,
        "total_predictions": total_predictions,
        "average_demand": average_demand
    }

# Prediction History API

@app.get("/all_predictions")
def all_predictions():

    return prediction_history

# AI Analytics API

@app.get("/analytics")
def analytics():

    high_risk = 0
    medium_risk = 0
    low_risk = 0

    for item in prediction_history:

        demand = item["predicted_demand"]

        if demand > 8000:
            high_risk += 1

        elif demand > 5000:
            medium_risk += 1

        else:
            low_risk += 1

    return {
        "high_risk_predictions": high_risk,
        "medium_risk_predictions": medium_risk,
        "low_risk_predictions": low_risk,
        "total_records": len(prediction_history)
    }
    
@app.get("/forecast")
def forecast():
    return {
        "next_24_hours": 7200,
        "next_7_days": 8500,
        "next_30_days": 9800,
        "confidence": 92
    }
    
@app.get("/root_cause")
def root_cause():
    return {
        "cause": "Demand spike detected in facility A",
        "impact": "High operational pressure",
        "actions": "Redistribute workload to backup facility"
    }
    
@app.get("/simulation")
def simulation():
    return {
        "scenario": "Facility Shutdown",
        "capacity_reduction": "32%",
        "cost_increase": "18%"
    }