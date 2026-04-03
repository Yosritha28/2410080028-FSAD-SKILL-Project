// src/pages/Landing.jsx
/*import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const [name, setName] = useState("");
  const { loginAsUser, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleUserLogin = () => {
    loginAsUser(name || "Student User");
    navigate("/user");
  };

  const handleAdminLogin = () => {
    loginAsAdmin(name || "Admin");
    navigate("/admin");
  };

  return (
    <div className="landing">
      <h1>NutriBalance – Smart Diet & Deficit Detector</h1>
      <p>
        Web app to monitor diets of children & adolescents, detect nutrient
        deficits, and suggest balanced meal plans.
      </p>

      <div className="login-card">
        <input
          type="text"
          placeholder="Enter your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="role-buttons">
          <button onClick={handleUserLogin}>Login as User</button>
          <button onClick={handleAdminLogin}>Login as Admin</button>
        </div>
      </div>
    </div>
  );
}*/

// src/pages/Landing.jsx
/*import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Layout from "../components/Layout";

export default function Landing() {
  const [name, setName] = useState("");
  const { loginAsUser, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleUserLogin = () => {
    loginAsUser(name || "Student User");
    navigate("/user");
  };

  const handleAdminLogin = () => {
    loginAsAdmin(name || "Admin");
    navigate("/admin");
  };

  return (
    <div className="landing-bg">
      <Layout>
        <div className="landing">
          <div className="landing-text">
            <h1>NutriBalance</h1>
            <h3>Balanced Diet & Nutrient Deficit Detector</h3>
            <p>
              Analyze dietary habits of children and adolescents, detect
              nutrient gaps, and get smart diet recommendations.
            </p>
          </div>

          <div className="landing-card">
            <h4>Quick Role Login</h4>
            <input
              type="text"
              placeholder="Enter your name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <div className="role-buttons">
              <button onClick={handleUserLogin} className="btn-primary">
                Login as User
              </button>
              <button onClick={handleAdminLogin} className="btn-secondary">
                Login as Admin
              </button>
            </div>
            <p className="note">
              * For demo, this is front-end only login (no backend).
            </p>
          </div>
        </div>
      </Layout>
    </div>
  );
}*/



// src/pages/Landing.jsx
/*import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function Landing({ onGoToLogin, onGoToRegister }) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet"
      leftSubtitle="Balance diets. Detect nutrient deficits early."
      leftChildren={
        <p>
          Track children’s meals, identify missing nutrients, and get simple
          diet suggestions tailored by age group.
        </p>
      }
      rightTitle="Welcome to NutriDiet"
      rightSubtitle="Get started by logging in or creating a new account."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onGoToLogin}
          >
            Login
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onGoToRegister}
          >
            Register
          </button>
        </>
      }
    />
  );
}*/



import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function Landing({ onGoToLogin, onGoToRegister }) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet"
      leftSubtitle="Balance diets. Detect nutrient deficits early."
      leftChildren={
        <>
          <span className="hero-badge">For children & adolescents</span>
          <ul className="hero-list">
            <li>Track daily meals in under 1 minute.</li>
            <li>Detect missing nutrients automatically.</li>
            <li>Get simple, age‑wise dietary tips.</li>
          </ul>
        </>
      }
      rightTitle="Welcome to NutriDiet"
      rightSubtitle="Get started by logging in or creating a new account."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onGoToLogin}
          >
            Login
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onGoToRegister}
          >
            Register
          </button>
        </>
      }
    />
  );
}