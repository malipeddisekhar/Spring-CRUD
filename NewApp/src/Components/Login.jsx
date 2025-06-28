import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../css/Login.css'; // CSS from previous step

function Login() {
  const nav = useNavigate();
  const [form, setform] = useState({
    email: "",
    psw: ""
  });

  const Change = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const Sub = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:1234/login', form);
      console.log(res.data);
      alert(res.data);
      res.data === "Login Success" ? nav("/adm") : null;
    } catch (err) {
      console.error("Server error:", err);
      alert("Server error! Please try again later.");
    }
  };

  return (
    <div className="container">
      <h2 className="heading">Login Page</h2>

      <div className="form-box">
        <form onSubmit={Sub}>
          <div className="form-group">
            <label>Email</label>
            <input onChange={Change} type="email" name="email" placeholder="Enter your email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input onChange={Change} type="password" name="psw" placeholder="Enter your password" />
          </div>

          <button type="submit" className="submit-btn">Login</button>
        </form>
      </div>

      <div className="live-preview">
        <p><strong>Email:</strong> {form.email}</p>
        <p><strong>Password:</strong> {form.psw}</p>
      </div>
    </div>
  );
}

export default Login;
