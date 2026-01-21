import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();

  const [Data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setData({ ...Data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:4000/user/register",
        Data
      );

      if (response.data) {
        alert("Registration successful");
        navigate("/login");
      }
    } catch (error) {
      alert("Registration failed");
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
        }}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontWeight: "bold",
          }}>
          BLOG REGISTER
        </h2>

        <form onSubmit={handleSubmit}>
         
          <div style={{ marginBottom: "10px" }}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={Data.name}
              onChange={handleChange}
              placeholder="Enter name"
              style={inputStyle}
              required />
          </div>

         
          <div style={{ marginBottom: "11px" }}>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={Data.email}
              onChange={handleChange}
              placeholder="Enter email"
              style={inputStyle}
              required />
          </div>

          
          <div style={{ marginBottom: "20px" }}>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={Data.password}
              onChange={handleChange}
              placeholder="Enter password"
              style={inputStyle}
              required/>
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
            REGISTER
          </button>
        </form>

        <p style={{textAlign:"center",marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#2563eb" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

export default Register;
