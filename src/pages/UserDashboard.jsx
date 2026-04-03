// src/pages/UserDashboard.jsx
/*import React, { useState } from "react";
import Navbar from "../components/Navbar";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <div className="page user-dashboard">
        <h2>User Dashboard</h2>
        <DietForm onSubmit={handleDietSubmit} />
        {todayEntry && (
          <>
            <NutrientSummary entry={todayEntry} />
            <Recommendations entry={todayEntry} />
          </>
        )}
        <UserHistoryTable history={history} />
      </div>
    </>
  );
}*/

// src/pages/UserDashboard.jsx
/*import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "../components/Layout";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <Layout>
        <div className="page user-dashboard">
          <header className="page-header">
            <h2>User Dashboard</h2>
            <p>Track your daily diet and see nutrient balance at a glance.</p>
          </header>

          <div className="two-column">
            <div className="column">
              <DietForm onSubmit={handleDietSubmit} />
            </div>
            <div className="column">
              {todayEntry && (
                <>
                  <NutrientSummary entry={todayEntry} />
                  <Recommendations entry={todayEntry} />
                </>
              )}
            </div>
          </div>

          <UserHistoryTable history={history} />
        </div>
      </Layout>
    </>
  );
}*/


// src/pages/UserDashboard.jsx
/*import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "../components/Layout";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <Layout>
        <div className="page user-dashboard">
          <header className="page-header">
            <h2>NutriDiet – User Dashboard</h2>
            <p>
              Enter today’s meals and check whether your diet is balanced or
              lacking key nutrients.
            </p>
          </header>

          <div className="two-column">
            <div className="column">
              <DietForm onSubmit={handleDietSubmit} />
            </div>
            <div className="column">
              {todayEntry ? (
                <>
                  <NutrientSummary entry={todayEntry} />
                  <Recommendations entry={todayEntry} />
                </>
              ) : (
                <div className="card">
                  <h3>No analysis yet</h3>
                  <p>
                    Fill in the diet details on the left to see your nutrient
                    summary and recommendations here.
                  </p>
                </div>
              )}
            </div>
          </div>

          <UserHistoryTable history={history} />
        </div>
      </Layout>
    </>
  );
}*/



// src/components/Navbar.jsx
/*import React, { useState } from "react";
import Navbar from "../components/Navbar";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <div className="user-dashboard-bg">
        <NutriDietSplitCardLayout
          leftTitle="Your daily Nutri snapshot"
          leftSubtitle="See how balanced your meals are today."
          leftChildren={
            <>
              {todayEntry ? (
                <>
                  <NutrientSummary entry={todayEntry} />
                  <Recommendations entry={todayEntry} />
                </>
              ) : (
                <div className="nd-left-placeholder">
                  <h3>Start by adding today’s meals</h3>
                  <p>
                    Fill the form on the right to check if your fruits, veggies,
                    milk, and snacks are in a healthy range.
                  </p>
                </div>
              )}
            </>
          }
          rightTitle="Log today’s meals"
          rightSubtitle="Fill quick details to analyse nutrient balance."
          rightChildren={<DietForm onSubmit={handleDietSubmit} />}
        />
        <div className="nd-history-strip">
          <UserHistoryTable history={history} />
        </div>
      </div>
    </>
  );
}*/



import React, { useState } from "react";
import Navbar from "../components/Navbar";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";
import DietForm from "../components/DietForm";
import NutrientSummary from "../components/NutrientSummary";
import Recommendations from "../components/Recommendations";
import UserHistoryTable from "../components/UserHistoryTable";

export default function UserDashboard() {
  const [todayEntry, setTodayEntry] = useState(null);
  const [history, setHistory] = useState([]);

  const handleDietSubmit = (entry) => {
    setTodayEntry(entry);
    setHistory((prev) => [...prev, entry]);
  };

  return (
    <>
      <Navbar />
      <div className="user-dashboard-bg">
        <div className="user-kpi-strip">
          <div className="kpi-card">
            <span className="kpi-label">Today’s balance score</span>
            <span className="kpi-value">{todayEntry ? "Good" : "—"}</span>
          </div>
          <div className="kpi-card">
            <span className="kpi-label">Entries this session</span>
            <span className="kpi-value">{history.length}</span>
          </div>
        </div>

        <NutriDietSplitCardLayout
          leftTitle="Your daily Nutri snapshot"
          leftSubtitle="See how balanced your meals are today."
          leftChildren={
            <>
              {todayEntry ? (
                <>
                  <NutrientSummary entry={todayEntry} />
                  <Recommendations entry={todayEntry} />
                </>
              ) : (
                <div className="nd-left-placeholder">
                  <h3>Start by adding today’s meals</h3>
                  <p>
                    Fill the form on the right to check if your fruits, veggies,
                    milk, and snacks are in a healthy range.
                  </p>
                </div>
              )}
            </>
          }
          rightTitle="Log today’s meals"
          rightSubtitle="Fill quick details to analyse nutrient balance."
          rightChildren={<DietForm onSubmit={handleDietSubmit} />}
        />
        <div className="nd-history-strip">
          <UserHistoryTable history={history} />
        </div>
      </div>
    </>
  );
}