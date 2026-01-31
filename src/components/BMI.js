import React, { useState } from "react";

function BMI({ setGoal }) {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    const h = height / 100;
    const value = (weight / (h * h)).toFixed(2);
    setBmi(value);
    setGoal(weight * 30);
  };

  return (
    <div>
      <input placeholder="Height (cm)" onChange={e => setHeight(e.target.value)} />
      <input placeholder="Weight (kg)" onChange={e => setWeight(e.target.value)} />
      <button onClick={calculateBMI}>Calculate BMI</button>
      {bmi && <p>BMI: {bmi}</p>}
    </div>
  );
}

export default BMI;
