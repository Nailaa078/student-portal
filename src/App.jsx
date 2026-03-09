import { useState } from "react";
import AuthPage from "./Pages/AuthPage";
import Dashboard from "./Pages/DashBoard";
import "./App.css";

function App() {
  // const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [auth, setAuth] = useState({
  isAuthenticated: false,
  userData: null
});
  return (
    <>
      {auth.isAuthenticated ? (
   <Dashboard user={auth.userData} />
) : (
   <AuthPage onAuth={setAuth} />
)}
    </>
  );
}

export default App;
