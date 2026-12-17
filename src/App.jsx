import { useEffect, useState } from "react";
import axios from "axios";
import QuestionGenerator from "./components/QuestionGenerator";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    axios
      .get("http://localhost:5000/")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Backend connection failed!");
      });
  }, []);

  return (
    <div>
      <QuestionGenerator/>
    </div>
  );
}

export default App;