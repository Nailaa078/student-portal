import { useState } from "react";
import LoginForm from "../components/Login";
import RegisterForm from "../components/Register";
import "../Pages/AuthPage.css";
function AuthPage({ onAuth }) {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="title">Student Portal</h2>

        <div className="tabs">
          <button
            className={activeTab === "login" ? "active" : ""}
            onClick={() => setActiveTab("login")}
          >
            Signin
          </button>

          <button
            className={activeTab === "register" ? "active" : ""}
            onClick={() => setActiveTab("register")}
          >
            Register
          </button>
        </div>

        <div className="form-container">
          {activeTab === "login" ? (
            <LoginForm onAuth={onAuth} />
          ) : (
            <RegisterForm onAuth={onAuth} />
          )}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;