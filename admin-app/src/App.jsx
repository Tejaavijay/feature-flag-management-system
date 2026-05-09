import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [organizationId, setOrganizationId] = useState("");

  const [featureKey, setFeatureKey] = useState("");
  const [enabled, setEnabled] = useState(false);

  const signup = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/auth/signup",
        {
          name,
          email,
          password,
          organizationId,
        }
      );

      alert(res.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  const createFeature = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/features/create",
        {
          featureKey,
          enabled,
          organizationId,
        }
      );

      alert(res.data.message);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">

      <h1>Admin Panel</h1>

      <div className="card">

        <h2>Admin Signup</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="text"
          placeholder="Organization ID"
          value={organizationId}
          onChange={(e) => setOrganizationId(e.target.value)}
        />

        <button onClick={signup}>
          Signup
        </button>

      </div>

      <div className="card">

        <h2>Create Feature Flag</h2>

        <input
          type="text"
          placeholder="Feature Key"
          value={featureKey}
          onChange={(e) => setFeatureKey(e.target.value)}
        />

        <label className="checkbox">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
          Enabled
        </label>

        <button onClick={createFeature}>
          Create Feature
        </button>

      </div>

    </div>
  );
}

export default App;