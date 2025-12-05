import React, { useState } from "react";
import "../../styles/login.css";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserDetails, setUserToken } from "../../global/features";

const Login = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState({
    text: "",
    type: "",
  });

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setMessage({ text: "", type: "" });
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateForm = () => {
    const { email, password } = formData;

    if (!email || !password) {
      setMessage({
        text: "Please enter both email and password.",
        type: "error",
      });
      return false;
    }

    if (!emailRegex.test(email)) {
      setMessage({
        text: "Please enter a valid email address.",
        type: "error",
      });
      return false;
    }

    if (password.length < 6) {
      setMessage({
        text: "Password must be at least 6 characters long.",
        type: "error",
      });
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
      try {
        const response = await axios.post(`${API_BASE_URL}/log-in`, formData);
        dispatch(setUserDetails(response.data.data));
        dispatch(setUserToken(response.data.token));
        setMessage({
          text: response.data.message,
          type: "success",
        });
      } catch (error) {
        const errData = error.response?.data;
        const text =
          typeof errData === "string"
            ? errData
            : errData?.message ||
              Object.values(errData || {})[0] ||
              "Login failed. Try again.";

        setMessage({
          text,
          type: "error",
        });

        console.log("Login error:", errData);
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back!</h2>
        <div className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button onClick={handleSubmit} className="login-button">
            Log In
          </button>
        </div>
        {message.text && (
          <div className={`message-box ${message.type}`}>{message.text}</div>
        )}
        <p className="forgot-password">
          <a href="#">Forgot Password?</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
