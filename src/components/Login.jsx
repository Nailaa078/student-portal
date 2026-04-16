import { useState, useEffect } from "react";
import StudentsData from "../Data/StudentsData.json";
import Button from './Button';

function LoginForm({ onAuth }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // page load par saved data load karega
  useEffect(() => {
    const savedEmail = localStorage.getItem("email");
    const savedPassword = localStorage.getItem("password");

    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRemember(true);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const student = StudentsData.students.find(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    );
    if (!student) {
      alert("Student not found. Please check your email.");
      return;
    }

    if (student.password !== password) {
      alert("Incorrect password. Please try again.");
      return;
    }

    // Remember Me save
    if (remember) {
      localStorage.setItem("email", email);
      localStorage.setItem("password", password);
    } else {
      localStorage.removeItem("email");
      localStorage.removeItem("password");
    }

    onAuth({
      isAuthenticated: true,
      userData: student,
    });

    alert("Login successful!");
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <label>Enter Email</label>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="email"
      />

      <label>Enter Password</label>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        className="password"
      />

      <div className="checkbox">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
        <label>Remember Me</label>
      </div>

      <Button type="submit">
        Sign In
      </Button>

      <p className="bottom-text">
        Don't have an account?
      </p>

    </form>
  );
}

export default LoginForm;