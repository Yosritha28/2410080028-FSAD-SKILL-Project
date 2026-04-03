/*import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function LoginChoice({
  onUserLoginClick,
  onAdminLoginClick,
  onBack,
}) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet Login"
      leftSubtitle="Choose how you want to access the app."
      leftChildren={
        <>
          <p>
            Admins manage nutrient data and track user patterns. Users log
            daily meals and see nutrient balance.
          </p>
          <button
            className="btn-outline"
            style={{ marginTop: "12px" }}
            onClick={onBack}
          >
            ← Back to Home
          </button>
        </>
      }
      rightTitle="Select role to continue"
      rightSubtitle="Pick Admin or User login."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onUserLoginClick}
          >
            Login as User
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onAdminLoginClick}
          >
            Login as Admin
          </button>
        </>
      }
    />
  );
}*/




import React from "react";
import NutriDietSplitCardLayout from "../components/NutriDietSplitCardLayout";

export default function LoginChoice({
  onUserLoginClick,
  onAdminLoginClick,
  onBack,
}) {
  return (
    <NutriDietSplitCardLayout
      leftTitle="NutriDiet Login"
      leftSubtitle="Choose how you want to access the app."
      leftChildren={
        <>
          <p>
            Admins manage nutrient data and track user patterns. Users log
            daily meals and see nutrient balance.
          </p>
          <button
            className="btn-outline"
            style={{ marginTop: "12px" }}
            onClick={onBack}
          >
            ← Back to Home
          </button>
        </>
      }
      rightTitle="Select role to continue"
      rightSubtitle="Pick Admin or User login."
      rightChildren={
        <>
          <button
            className="btn-primary"
            style={{ width: "100%", marginBottom: "10px" }}
            onClick={onUserLoginClick}
          >
            Login as User
          </button>
          <button
            className="btn-secondary"
            style={{ width: "100%" }}
            onClick={onAdminLoginClick}
          >
            Login as Admin
          </button>
        </>
      }
    />
  );
}