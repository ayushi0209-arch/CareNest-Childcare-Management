
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Heart, ArrowLeft } from "lucide-react";
import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

 
const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://https://carenest-backend-qpkh.onrender.com/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Login failed");
      return;
    }

    localStorage.setItem("carenestToken", data.token);
    localStorage.setItem("carenestUser", JSON.stringify(data.user));

    alert("Login successful! Welcome to CareNest.");

    // Redirect according to user role
if (data.user.role === "Parent") {
  window.location.href = "/parent-dashboard";
} else if (data.user.role === "Provider") {
  window.location.href = "/provider-dashboard";
} else {
  window.location.href = "/";
}

  } catch (error) {
    console.error("Login error:", error);
    alert("Unable to connect to the server. Please try again.");
  }
};


  return (
    <div className="login-page">
      <div className="login-container">

        <Link to="/" className="back-home">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="login-card">
          <div className="login-logo">
            <Heart size={30} fill="currentColor" />
            <h2>CareNest</h2>
          </div>

          <h1>Welcome Back!</h1>
          <p className="login-subtitle">
            Login to continue your childcare journey.
          </p>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="login-options">
              <label className="remember-label">
                <input type="checkbox" />
                Remember me
              </label>
              <span className="forgot-password">Forgot Password?</span>
            </div>

            <button type="submit" className="login-submit">
              Login
            </button>
          </form>

          <p className="register-text">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
        </div>

        <p className="login-footer">
          © 2026 CareNest. Caring for little ones, together.
        </p>
      </div>
    </div>
  );
}

export default Login;
