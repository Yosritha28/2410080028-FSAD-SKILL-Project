// src/pages/AuthWrapper.jsx
/*import React, { useState } from "react";
import Register from "../components/Register";
import Landing from "../pages/Landing"; // your existing landing/login screen

export default function AuthWrapper() {
  const [screen, setScreen] = useState("landing"); // "landing" | "register"

  const handleRegisterSuccess = (name) => {
    // For now, just log and go back to landing; you can navigate to /user later
    console.log("Registered user:", name);
    setScreen("landing");
  };

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("landing")}
        onRegister={handleRegisterSuccess}
      />
    );
  }

  // default: landing screen
  return (
    <Landing
      onGoToRegister={() => setScreen("register")}
    />
  );
}*/



// src/pages/AuthWrapper.jsx
/*import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Register from "../components/Register";
import Landing from "../pages/Landing";

export default function AuthWrapper() {
  const [screen, setScreen] = useState("landing"); // "landing" | "register"
  const { loginAsUser } = useAuth();
  const navigate = useNavigate();

  const handleRegisterSuccess = (name) => {
    // After successful registration:
    // 1) log the user in as "user" role
    // 2) go directly to /user dashboard
    loginAsUser(name || "New User");
    navigate("/user");
  };

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("landing")}
        onRegister={handleRegisterSuccess}
      />
    );
  }

  // default: landing screen
  return (
    <Landing
      onGoToRegister={() => setScreen("register")}
    />
  );
}*/



/*import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Landing from "./Landing";
import LoginChoice from "./LoginChoice";
import UserLogin from "./UserLogin";
import AdminLogin from "./AdminLogin";
import Register from "../components/Register";

export default function AuthWrapper() {
  const [screen, setScreen] = useState("home");
  const { loginAsUser, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleAdminLogin = ({ name }) => {
    loginAsAdmin(name || "Admin");
    navigate("/admin");
  };

  const handleUserLogin = ({ name }) => {
    loginAsUser(name || "User");
    navigate("/user");
  };

  const handleRegister = (userData) => {
    loginAsUser(userData.fullName || "New User");
    navigate("/user");
  };

  if (screen === "loginChoice") {
    return (
      <LoginChoice
        onBack={() => setScreen("home")}
        onUserLoginClick={() => setScreen("userLogin")}
        onAdminLoginClick={() => setScreen("adminLogin")}
      />
    );
  }

  if (screen === "userLogin") {
    return (
      <UserLogin
        onBack={() => setScreen("loginChoice")}
        onUserLogin={handleUserLogin}
      />
    );
  }

  if (screen === "adminLogin") {
    return (
      <AdminLogin
        onBack={() => setScreen("loginChoice")}
        onAdminLogin={handleAdminLogin}
      />
    );
  }

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("home")}
        onRegister={handleRegister}
      />
    );
  }

  return (
    <Landing
      onGoToLogin={() => setScreen("loginChoice")}
      onGoToRegister={() => setScreen("register")}
    />
  );
}*/



import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Landing from "./Landing";
import LoginChoice from "./LoginChoice";
import UserLogin from "./UserLogin";
import AdminLogin from "./AdminLogin";
import Register from "../components/Register";

export default function AuthWrapper() {
  const [screen, setScreen] = useState("home");
  const { loginAsUser, loginAsAdmin } = useAuth();
  const navigate = useNavigate();

  const handleAdminLogin = ({ name }) => {
    loginAsAdmin(name || "Admin");
    navigate("/admin");
  };

  const handleUserLogin = ({ name }) => {
    loginAsUser(name || "User");
    navigate("/user");
  };

  const handleRegister = (userData) => {
    loginAsUser(userData.fullName || "New User");
    navigate("/user");
  };

  if (screen === "loginChoice") {
    return (
      <LoginChoice
        onBack={() => setScreen("home")}
        onUserLoginClick={() => setScreen("userLogin")}
        onAdminLoginClick={() => setScreen("adminLogin")}
      />
    );
  }

  if (screen === "userLogin") {
    return (
      <UserLogin
        onBack={() => setScreen("loginChoice")}
        onUserLogin={handleUserLogin}
      />
    );
  }

  if (screen === "adminLogin") {
    return (
      <AdminLogin
        onBack={() => setScreen("loginChoice")}
        onAdminLogin={handleAdminLogin}
      />
    );
  }

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("home")}
        onRegister={handleRegister}
      />
    );
  }

  return (
    <Landing
      onGoToLogin={() => setScreen("loginChoice")}
      onGoToRegister={() => setScreen("register")}
    />
  );
}