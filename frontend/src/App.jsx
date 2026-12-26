import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Connecting to CURATE...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((response) => response.json())
      .then((data) => {
        setMessage(`${data.application} server: ${data.status}`);
      })
      .catch(() => {
        setMessage("Unable to connect to the backend.");
      });
  }, []);

  return (
    <div className="app">
      <h1>CURATE</h1>
      <p>Where Talent Meets Opportunity.</p>

      <div className="connection">
        <h3>Backend Connection</h3>
        <p>{message}</p>
      </div>
    </div>
  );
}

export default App;