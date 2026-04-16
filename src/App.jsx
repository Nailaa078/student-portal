import { useState } from "react";
import AuthPage from "./Pages/AuthPage";
import Dashboard from "./Pages/DashBoard";
import "./App.css";

function App() {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    userData: null
  });

  const setUserData = (newUserData) => {
    setAuth(prev => ({ ...prev, userData: newUserData }));
  };

  return (
    <>
      {auth.isAuthenticated ? (
        <Dashboard user={auth.userData} setUserData={setUserData} setAuth={setAuth} />
      ) : (
        <AuthPage onAuth={setAuth} />
      )}
    </>
  );
}

export default App;
