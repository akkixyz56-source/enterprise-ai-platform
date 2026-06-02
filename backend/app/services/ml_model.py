import numpy as np
from sklearn.linear_model import LinearRegression

# Dummy training data
X = np.array([1000, 2000, 3000, 4000, 5000]).reshape(-1, 1)

y = np.array([1200, 2400, 3600, 4800, 6000])

# Train model
model = LinearRegression()

model.fit(X, y)


def predict_future_demand(sales):

    prediction = model.predict([[sales]])

    return round(float(prediction[0]), 2)