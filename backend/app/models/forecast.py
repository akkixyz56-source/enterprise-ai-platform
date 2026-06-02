from sqlalchemy import Column, Integer, String, Float
from app.database.db import Base

class Forecast(Base):
    __tablename__ = "forecasts"

    id = Column(Integer, primary_key=True, index=True)
    product_name = Column(String)
    predicted_demand = Column(Float)