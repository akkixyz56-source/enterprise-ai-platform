def generate_dashboard_summary(
        total_predictions,
        average_demand):

    if average_demand > 5000:

        system_health = "Critical"

        business_status = (
            "High operational pressure"
        )

    elif average_demand > 3000:

        system_health = "Warning"

        business_status = (
            "Moderate operational load"
        )

    else:

        system_health = "Stable"

        business_status = (
            "Operations normal"
        )

    return {

        "system_health":
            system_health,

        "business_status":
            business_status,

        "total_predictions":
            total_predictions,

        "average_demand":
            average_demand
    }