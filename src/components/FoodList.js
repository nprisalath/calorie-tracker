import React from "react";

function FoodList({ foods }) {
  return (
    <ul>
      {foods.map((f, i) => (
        <li key={i}>{f.name} - {f.calories} kcal</li>
      ))}
    </ul>
  );
}

export default FoodList;
