import React, { useState } from "react";
import "../../styles/register.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setMessage("Error: Passwords do not match!");
      return false;
    }

    if (!formData.username || !formData.email || !formData.password) {
      setMessage("Error: Please fill in all fields.");
      return false;
    } else {
      return true;
    }
  };

  const API_BASE_URL =
    "https://cohort5-frontend-todo-app.onrender.com/api/user";
  const handleSubmit = async e => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      try {
        const response = await axios.post(`${API_BASE_URL}/sign-up`, formData);
        setMessage(response.data.message);
        console.log(response.data);
        setFormData({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });
        setTimeout(() => {
          navigate("/login");
        }, 5000);
      } catch (error) {
        console.log(error);
      }
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="form-card">
        <h2>Create Account</h2>

        <div>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Choose a unique username"
              className="input-field"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="input-field"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              className="input-field"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Enter password again"
              className="input-field"
            />
          </div>

          <button onClick={handleSubmit} className="submit-button">
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        {message && (
          <div
            className={`message-box ${
              message.startsWith("Error") ? "error" : "success"
            }`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
