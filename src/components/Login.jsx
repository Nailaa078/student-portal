import { useState } from "react";
function LoginForm({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Submitted");
    onAuth(true);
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