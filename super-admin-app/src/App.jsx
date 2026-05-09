import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [name, setName] = useState("");
  const [organizations, setOrganizations] = useState([]);

  const fetchOrganizations = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/organizations"
      );

      setOrganizations(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const createOrganization = async () => {

    if (!name) return;

    try {

      await axios.post(
        "http://localhost:5000/api/organizations/create",
        { name }
      );

      const updatedOrganizations = await axios.get(
        "http://localhost:5000/api/organizations"
      );

      setOrganizations(updatedOrganizations.data);

      setName("");

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, []);

  return (
    <div className="container">

      <h1>Super Admin Panel</h1>

      <div className="form">

        <input
          type="text"
          placeholder="Organization Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={createOrganization}>
          Create
        </button>

      </div>

      <h2>Organizations</h2>

      <div className="card-container">

        {organizations.map((org) => (
          <div className="card" key={org._id}>
            {org.name}
          </div>
        ))}

      </div>

    </div>
  );
}

export default App;

