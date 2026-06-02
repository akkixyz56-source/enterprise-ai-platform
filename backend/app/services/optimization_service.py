def generate_recommendation(predicted_value):

    if predicted_value > 5000:
        return {
            "recommendation":
                "Redistribute workload to backup facility",
            "expected_savings": "18%",
            "risk_level": "High"
        }

    elif predicted_value > 3000:
        return {
            "recommendation":
                "Optimize cooling utilization",
            "expected_savings": "10%",
            "risk_level": "Medium"
        }

    return {
        "recommendation":
            "Operations running normally",
        "expected_savings": "2%",
        "risk_level": "Low"
    }