def detect_anomaly(value):

    if value > 5000:
        return {
            "status": "Anomaly Detected",
            "severity": "High"
        }

    return {
        "status": "Normal",
        "severity": "Low"
    }