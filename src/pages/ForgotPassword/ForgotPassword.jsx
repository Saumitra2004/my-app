import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    if (!value) return "Email is required";
    if (!value.includes("@")) return "Email must contain @";
    if (!value.includes(".")) return "Email must contain a dot (.)";
    return "";
  };

  const handleSubmit = () => {
    const emailError = validateEmail(email);

    if (emailError) {
      setError(emailError);
      return;
    }

    setError("");
    alert("Reset link sent!");
  };

  return (
    <div className="fp-container">
      <div className="fp-box">
        <h2>Forgot Password</h2>

        <input
          type="text"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
        />

        {error && <p className="error">{error}</p>}

        <button className="fp-btn" onClick={handleSubmit}>
          Send Reset Link
        </button>

        <p className="back-login">
          <Link to="/">← Back to Login</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;