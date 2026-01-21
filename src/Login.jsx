import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate=useNavigate();

  const [Data,setData]=useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({...Data,[e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:4000/user/login",
        Data
      );

      if (response.data) {
        localStorage.setItem("id", response.data._id);
        localStorage.setItem("token",response.data.token)
        alert("Login successfully");
        navigate("/profile");
      }
    } catch (error) {
      alert("Invalid email or password");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
       
      }}>
      <div
        style={{
        padding: "30px",
          width: "350px",
          borderRadius: "10px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }} >
        <h2 style={{ textAlign: "center", marginBottom: "20px" ,fontWeight:"bold"}}>
         BLOG LOGIN
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "15px" }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={Data.email}
              onChange={handleChange}
              placeholder="Enter email"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={Data.password}
              onChange={handleChange}
              placeholder="Enter password"
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "5px",
                borderRadius: "5px",
                border: "1px solid #ccc",
              }}
              required
            />
          </div>

          <button
  type="submit"
  style={{
    width: "100%",
    padding: "10px",
    backgroundColor: "#2563eb", 
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  }}>
  LOGIN
</button>

        </form>

        {/* <p style={{ textAlign: "center", marginTop: "15px" }}>
          Don’t have an account?{" "} */}
          
       
      </div>
    </div>
  );
};

export default Login;
