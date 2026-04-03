// src/components/NutrientDataManager.jsx
/*import React, { useState } from "react";

export default function NutrientDataManager() {
  const [rda, setRda] = useState({
    "5-9": { calories: 1600, iron: 10, calcium: 800 },
    "10-13": { calories: 2000, iron: 12, calcium: 1000 },
    "14-18": { calories: 2200, iron: 15, calcium: 1200 },
  });

  return (
    <div className="card">
      <h3>Recommended Nutrient Data (RDA)</h3>
      <table className="summary-table">
        <thead>
          <tr>
            <th>Age Group</th>
            <th>Calories</th>
            <th>Iron (mg)</th>
            <th>Calcium (mg)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(rda).map(([age, val]) => (
            <tr key={age}>
              <td>{age}</td>
              <td>{val.calories}</td>
              <td>{val.iron}</td>
              <td>{val.calcium}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ fontSize: "0.9rem", marginTop: 8 }}>
        * In later reviews, this section can allow editing and saving updated RDA
        values.
      </p>
    </div>
  );
}*/



/*import React, { useState } from "react";

export default function NutrientDataManager() {
  const [rda] = useState([
    {
      ageGroup: "5–9 years",
      calories: "1400–1600",
      protein: "19–34 g",
      iron: "10 mg",
      calcium: "800–1000 mg",
    },
    {
      ageGroup: "10–13 years",
      calories: "1800–2000",
      protein: "34–40 g",
      iron: "12 mg",
      calcium: "1000 mg",
    },
    {
      ageGroup: "14–18 years",
      calories: "2000–2400",
      protein: "46–52 g",
      iron: "15 mg",
      calcium: "1300 mg",
    },
  ]);

  return (
    <div className="card ndm-card">
      <table className="summary-table">
        <thead>
          <tr>
            <th>Age group</th>
            <th>Calories / day</th>
            <th>Protein / day</th>
            <th>Iron / day</th>
            <th>Calcium / day</th>
          </tr>
        </thead>
        <tbody>
          {rda.map((row, idx) => (
            <tr key={idx}>
              <td>{row.ageGroup}</td>
              <td>{row.calories}</td>
              <td>{row.protein}</td>
              <td>{row.iron}</td>
              <td>{row.calcium}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ndm-note">
        * Demo values for project prototype only (not medical advice).
      </p>
    </div>
  );
}*/



import React, { useState } from "react";

export default function NutrientDataManager() {
  const [rda] = useState([
    {
      ageGroup: "5–9 years",
      calories: "1400–1600",
      protein: "19–34 g",
      iron: "10 mg",
      calcium: "800–1000 mg",
    },
    {
      ageGroup: "10–13 years",
      calories: "1800–2000",
      protein: "34–40 g",
      iron: "12 mg",
      calcium: "1000 mg",
    },
    {
      ageGroup: "14–18 years",
      calories: "2000–2400",
      protein: "46–52 g",
      iron: "15 mg",
      calcium: "1300 mg",
    },
  ]);

  return (
    <div className="card ndm-card">
      <table className="summary-table">
        <thead>
          <tr>
            <th>Age group</th>
            <th>Calories / day</th>
            <th>Protein / day</th>
            <th>Iron / day</th>
            <th>Calcium / day</th>
          </tr>
        </thead>
        <tbody>
          {rda.map((row, idx) => (
            <tr key={idx}>
              <td>{row.ageGroup}</td>
              <td>{row.calories}</td>
              <td>{row.protein}</td>
              <td>{row.iron}</td>
              <td>{row.calcium}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="ndm-note">
        * Demo values for project prototype only (not medical advice).
      </p>
    </div>
  );
}