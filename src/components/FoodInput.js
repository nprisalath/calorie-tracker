import React, { useState } from "react";
import { foodIngredients } from "../data/foodData";

function FoodInput({ addFood }) {
  const [food, setFood] = useState("");

  return (
    <div>
      <input
        placeholder="Enter food name"
        value={food}
        onChange={e => setFood(e.target.value.toLowerCase())}
      />
      <button onClick={() => { addFood(food); setFood(""); }}>
        Add Food
      </button>
    </div>
  );
}

export default FoodInput;
