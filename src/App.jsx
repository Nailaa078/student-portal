import { useState } from "react";
import AuthPage from "./Pages/AuthPage";
import Dashboard from "./Pages/DashBoard";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {isLoggedIn ? (
        <Dashboard />
      ) : (
        <AuthPage onAuth={setIsLoggedIn} />
      )}
    </>
  );
}

export default App;
