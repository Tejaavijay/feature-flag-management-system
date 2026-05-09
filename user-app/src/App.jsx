import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [featureKey, setFeatureKey] = useState("");
  const [organizationId, setOrganizationId] = useState("");
  const [result, setResult] = useState("");

  const checkFeature = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/features/check",
        {
          featureKey,
          organizationId,
        }
      );

      setResult(
        res.data.enabled
          ? "Feature is ENABLED ✅"
          : "Feature is DISABLED ❌"
      );

    } catch (error) {

      setResult("Feature not found ❌");
    }
  };

  return (
    <div className="container">

      <div className="card">

        <h1>User Feature Checker</h1>

        <input
          type="text"
          placeholder="Enter Feature Key"
          value={featureKey}
          onChange={(e) => setFeatureKey(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter Organization ID"
          value={organizationId}
          onChange={(e) => setOrganizationId(e.target.value)}
        />

        <button onClick={checkFeature}>
          Check Feature
        </button>

        {result && (
          <h2>{result}</h2>
        )}

      </div>

    </div>
  );
}

export default App;