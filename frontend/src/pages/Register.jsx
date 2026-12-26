
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowLeft, Eye, EyeOff } from "lucide-react";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "Parent"
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 
const handleRegister = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      "http://https://carenest-backend-qpkh.onrender.com/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Registration failed");
      return;
    }

    alert("Registration successful! Please login.");
    window.location.href = "/login";

  } catch (error) {
    console.error("Registration error:", error);
    alert("Unable to connect to the server. Please try again.");
  }
};


  return (
    <div className="register-page">
      <div className="register-container">

        <Link to="/" className="register-back">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="register-card">

          <div className="register-logo">
            <Heart size={30} fill="currentColor" />
            <h2>CareNest</h2>
          </div>

          <h1>Create Your Account</h1>
          <p className="register-subtitle">
            Join CareNest and make childcare easier.
          </p>

          <form onSubmit={handleRegister}>

            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit phone number"
              required
            />

            <label>Password</label>
            <div className="register-password">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
              />

              <button
                type="button"
                className="register-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <label>Register As</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="Parent">Parent</option>
              <option value="Provider">Childcare Provider</option>
              <option value="Admin">Admin</option>
            </select>

            <button type="submit" className="register-submit">
              Create Account
            </button>

          </form>

          <p className="register-login">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

        <p className="register-footer">
          © 2026 CareNest. Caring for little ones, together.
        </p>

      </div>
    </div>
  );
}

export default Register;
