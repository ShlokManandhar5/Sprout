import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Connecting to Sprout...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/")
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Could not connect to Sprout API"));
  }, []);

  return (
    <main>
      <h1>Sprout 🌱</h1>
      <p>Every Child's Journey, Beautifully Tracked</p>
      <h2>{message}</h2>
    </main>
  );
}

export default App;