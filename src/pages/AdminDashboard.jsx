// src/pages/AdminDashboard.jsx
/*import React from "react";
import Navbar from "../components/Navbar";
import NutrientDataManager from "../components/NutrientDataManager";
import UserHealthTable from "../components/UserHealthTable";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />
      <div className="page admin-dashboard">
        <h2>Admin Dashboard</h2>
        <NutrientDataManager />
        <UserHealthTable />
      </div>
    </>
  );
}*/

// src/pages/AdminDashboard.jsx
/*import React from "react";
import Navbar from "../components/Navbar";
import Layout from "../components/Layout";
import NutrientDataManager from "../components/NutrientDataManager";
import UserHealthTable from "../components/UserHealthTable";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />
      <Layout>
        <div className="page admin-dashboard">
          <header className="page-header">
            <h2>Admin Dashboard</h2>
            <p>Manage nutrient data and monitor user health patterns.</p>
          </header>

          <div className="two-column">
            <div className="column">
              <NutrientDataManager />
            </div>
            <div className="column">
              <UserHealthTable />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}*/



// src/pages/AdminDashboard.jsx
/*import React from "react";
import Navbar from "../components/Navbar";
import Layout from "../components/Layout";
import NutrientDataManager from "../components/NutrientDataManager";
import UserHealthTable from "../components/UserHealthTable";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />
      <Layout>
        <div className="page admin-dashboard">
          <header className="page-header">
            <h2>NutriDiet – Admin Dashboard</h2>
            <p>
              Configure age‑wise nutrient targets and monitor user diet patterns
              to plan interventions.
            </p>
          </header>

          <div className="two-column">
            <div className="column">
              <NutrientDataManager />
            </div>
            <div className="column">
              <UserHealthTable />
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}*/



import React from "react";
import Navbar from "../components/Navbar";
import NutrientDataManager from "../components/NutrientDataManager";
import UserHealthTable from "../components/UserHealthTable";

export default function AdminDashboard() {
  return (
    <>
      <Navbar />
      <div className="admin-dashboard-bg">
        <div className="admin-dashboard-wrapper">
          <header className="admin-header">
            <div>
              <h2>NutriDiet Admin Dashboard</h2>
              <p>
                Review nutrient standards and monitor children’s diet patterns
                to trigger timely interventions.
              </p>
            </div>
            <div className="admin-badge">Admin</div>
          </header>

          <div className="admin-grid">
            <div className="admin-card admin-card-rda">
              <h3>Age-wise nutrient targets</h3>
              <p className="admin-card-sub">
                Configure recommended daily intake for different age groups.
              </p>
              <NutrientDataManager />
            </div>

            <div className="admin-card admin-card-users">
              <h3>User diet & deficits overview</h3>
              <p className="admin-card-sub">
                See sample users and detected nutrient gaps at a glance.
              </p>
              <UserHealthTable />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}