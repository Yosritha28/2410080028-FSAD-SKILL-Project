// src/components/Recommendations.jsx
/*import React from "react";

export default function Recommendations({ entry }) {
  const tips = [];

  if (entry.fruits < 2) tips.push("Add at least one more fruit serving today.");
  if (entry.vegetables < 3)
    tips.push("Increase cooked or raw vegetables in lunch/dinner.");
  if (entry.milk < 2)
    tips.push("Add a cup of milk/curd for better calcium intake.");
  if (entry.junk > 1)
    tips.push("Reduce packaged snacks; replace with nuts or fruits.");

  if (tips.length === 0) {
    tips.push("Great job! Your overall pattern looks balanced today.");
  }

  return (
    <div className="card">
      <h3>Personalized Recommendations</h3>
      <ul>
        {tips.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}*/



// src/components/Recommendations.jsx
/*import React from "react";

export default function Recommendations({ entry }) {
  const tips = [];

  if (entry.fruits < 2) tips.push("Add at least one more fruit serving today.");
  if (entry.vegetables < 3)
    tips.push("Increase vegetables in lunch or dinner.");
  if (entry.milk < 2) tips.push("Add a cup of milk/curd for calcium.");
  if (entry.junk > 1)
    tips.push("Reduce packaged snacks; replace with nuts or fruits.");

  if (tips.length === 0) {
    tips.push("Great work! Your pattern looks balanced today.");
  }

  return (
    <div className="card">
      <h3>Personalised recommendations</h3>
      <ul className="recommend-list">
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}*/


import React from "react";

export default function Recommendations({ entry }) {
  const tips = [];

  if (entry.fruits < 2) tips.push("Add at least one more fruit serving today.");
  if (entry.vegetables < 3)
    tips.push("Increase vegetables in lunch or dinner.");
  if (entry.milk < 2) tips.push("Add a cup of milk/curd for calcium.");
  if (entry.junk > 1)
    tips.push("Reduce packaged snacks; replace with nuts or fruits.");

  if (tips.length === 0) {
    tips.push("Great work! Your pattern looks balanced today.");
  }

  return (
    <div className="card">
      <h3>Personalised recommendations</h3>
      <ul className="recommend-list">
        {tips.map((tip, i) => (
          <li key={i}>{tip}</li>
        ))}
      </ul>
    </div>
  );
}