def generate_alert(severity):

    if severity == "High":
        return {
            "alert":
                "Critical demand spike detected",
            "action":
                "Notify operations team immediately"
        }

    elif severity == "Medium":
        return {
            "alert":
                "Demand variation detected",
            "action":
                "Monitor inventory closely"
        }

    return {
        "alert":
            "System stable",
        "action":
            "No action required"
    }