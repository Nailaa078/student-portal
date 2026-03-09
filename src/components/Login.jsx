import { useState } from "react";
import StudentsData from "../Data/StudentsData.json";

function LoginForm({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const student = StudentsData.students.find(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );

    if (!student) {
      alert("Student not found. Please check your email.");
      return;
    }

    alert("Login Submitted");

    onAuth({
      isAuthenticated: true,
      userData: student,
    });

    setEmail("");
    setPassword("");
  };
 
  return (
    <form onSubmit={handleSubmit} className="form">
        <label htmlFor="email">Enter email </label>
      <input type="email" placeholder="Email" 
      value={email} onChange={(e) =>setEmail(e.target.value)}
      required />
      

<label htmlFor="password">Enter Password</label>
      <input type="password" placeholder="Password" 
      value={password} onChange={(e) =>setPassword(e.target.value)}
      required />

      <div className="checkbox">
        <input type="checkbox" id="remember" />
        <label htmlFor="remember">Remember Me</label>
      </div>

      <button type="submit" className="btn">
        Sign In
      </button>

      <p className="bottom-text">
        Don't have an account?
      </p>
    </form>
  );
}

export default LoginForm;