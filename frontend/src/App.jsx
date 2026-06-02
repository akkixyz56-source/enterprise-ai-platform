import { useEffect, useState } from "react";
import axios from "axios";
import {
LineChart,
Line,
XAxis,
YAxis,
Tooltip,
CartesianGrid,
ResponsiveContainer,
} from "recharts";

function App() {
const [dashboard, setDashboard] = useState({});
const [analytics, setAnalytics] = useState({});
const [forecast, setForecast] = useState({});
const [prediction, setPrediction] = useState(null);

const [productName, setProductName] = useState("");
const [sales, setSales] = useState("");

const [chartData, setChartData] = useState([]);
const [loading, setLoading] = useState(false);

useEffect(() => {
fetchDashboard();
fetchAnalytics();
fetchForecast();
fetchPredictionHistory();
}, []);

const fetchDashboard = async () => {
try {
const res = await axios.get("http://127.0.0.1:8000/dashboard");
setDashboard(res.data);
} catch (err) {
console.log(err);
}
};

const fetchAnalytics = async () => {
try {
const res = await axios.get("http://127.0.0.1:8000/analytics");
setAnalytics(res.data);
} catch (err) {
console.log(err);
}
};

const fetchForecast = async () => {
try {
const res = await axios.get("http://127.0.0.1:8000/forecast");
setForecast(res.data);
} catch (err) {
console.log(err);
}
};

const fetchPredictionHistory = async () => {
try {
const res = await axios.get(
"http://127.0.0.1:8000/all_predictions"
);

  const formatted = res.data.map((item) => ({
    product: item.product_name,
    demand: item.predicted_demand,
  }));

  setChartData(formatted);
} catch (err) {
  console.log(err);
}

};

const handlePredict = async () => {
if (!productName || !sales) {
alert("Enter Product Name and Sales");
return;
}

setLoading(true);

try {
  const response = await axios.post(
    "http://127.0.0.1:8000/predict",
    {
      product_name: productName,
      sales_last_month: parseInt(sales),
    }
  );

  setPrediction(response.data);

  fetchDashboard();
  fetchAnalytics();
  fetchPredictionHistory();

  setProductName("");
  setSales("");
} catch (error) {
  console.log(error);
  alert("Prediction Failed");
}

setLoading(false);

};

return (
<div
style={{
backgroundColor: "#0f172a",
minHeight: "100vh",
padding: "30px",
color: "white",
fontFamily: "Arial",
}}
>
<h1
style={{
textAlign: "center",
fontSize: "48px",
marginBottom: "30px",
}}
>
Enterprise AI Dashboard
</h1>

  <div
    style={{
      backgroundColor: "#1e293b",
      padding: "20px",
      borderRadius: "15px",
      marginBottom: "30px",
    }}
  >
    <h2 style={{ textAlign: "center" }}>
      AI Prediction Engine
    </h2>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        marginTop: "20px",
      }}
    >
      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        style={{
          padding: "12px",
          width: "250px",
          borderRadius: "10px",
        }}
      />

      <input
        type="number"
        placeholder="Sales Last Month"
        value={sales}
        onChange={(e) => setSales(e.target.value)}
        style={{
          padding: "12px",
          width: "250px",
          borderRadius: "10px",
        }}
      />

      <button
        onClick={handlePredict}
        style={{
          backgroundColor: "#38bdf8",
          color: "white",
          border: "none",
          padding: "12px 25px",
          borderRadius: "10px",
          cursor: "pointer",
        }}
      >
        {loading ? "Predicting..." : "Predict"}
      </button>
    </div>
  </div>

  {prediction && (
    <div
      style={{
        backgroundColor: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        marginBottom: "30px",
        textAlign: "center",
      }}
    >
      <h2>AI Prediction Result</h2>

      <h3>Product: {prediction.product}</h3>
      <h3>Predicted Demand: {prediction.predicted_demand}</h3>
      <h3 style={{ color: "orange" }}>
        Severity: {prediction.severity}
      </h3>
      <h3>
        Recommendation: {prediction.recommendation}
      </h3>
      <h3 style={{ color: "red" }}>
        Alert: {prediction.anomaly_status}
      </h3>
    </div>
  )}

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "20px",
      marginBottom: "30px",
    }}
  >
    <div style={{ backgroundColor: "#1e293b", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>System Health</h2>
      <h3>{dashboard.system_health}</h3>
    </div>

    <div style={{ backgroundColor: "#1e293b", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>Business Status</h2>
      <h3>{dashboard.business_status}</h3>
    </div>

    <div style={{ backgroundColor: "#1e293b", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>Total Predictions</h2>
      <h3>{dashboard.total_predictions}</h3>
    </div>

    <div style={{ backgroundColor: "#1e293b", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>Average Demand</h2>
      <h3>{dashboard.average_demand}</h3>
    </div>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: "20px",
      marginBottom: "30px",
    }}
  >
    <div style={{ backgroundColor: "#dc2626", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>High Risk</h2>
      <h1>{analytics.high_risk_predictions || 0}</h1>
    </div>

    <div style={{ backgroundColor: "#f97316", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>Medium Risk</h2>
      <h1>{analytics.medium_risk_predictions || 0}</h1>
    </div>

    <div style={{ backgroundColor: "#65a30d", padding: "25px", borderRadius: "15px", textAlign: "center" }}>
      <h2>Low Risk</h2>
      <h1>{analytics.low_risk_predictions || 0}</h1>
    </div>
  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: "20px",
      marginBottom: "30px",
    }}
  >
    <div style={{ backgroundColor: "#2563eb", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
      <h3>24 Hours</h3>
      <h2>{forecast.next_24_hours}</h2>
    </div>

    <div style={{ backgroundColor: "#7c3aed", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
      <h3>7 Days</h3>
      <h2>{forecast.next_7_days}</h2>
    </div>

    <div style={{ backgroundColor: "#059669", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
      <h3>30 Days</h3>
      <h2>{forecast.next_30_days}</h2>
    </div>

    <div style={{ backgroundColor: "#ea580c", padding: "20px", borderRadius: "15px", textAlign: "center" }}>
      <h3>Confidence</h3>
      <h2>{forecast.confidence}%</h2>
    </div>
  </div>

  <div
    style={{
      backgroundColor: "#1e293b",
      padding: "20px",
      borderRadius: "15px",
    }}
  >
    <h2 style={{ textAlign: "center" }}>
      Demand Forecast Analytics
    </h2>

    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="product" />
        <YAxis />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="demand"
          stroke="#38bdf8"
          strokeWidth={4}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
</div>

);
}

export default App;