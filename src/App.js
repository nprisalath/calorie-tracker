import React, { useState } from "react";
import BMI from "./components/BMI";
import FoodInput from "./components/FoodInput";
import FoodList from "./components/FoodList";
import { ingredientCalories, foodIngredients } from "./data/foodData";

function App() {
  const [foods, setFoods] = useState([]);
  const [goal, setGoal] = useState(0);

  const calculateCalories = (food) => {
    if (!foodIngredients[food]) {
      alert("Food not found");
      return 0;
    }

    let total = 0;
    for (let item in foodIngredients[food]) {
      total += ingredientCalories[item] * foodIngredients[food][item];
    }
    return Math.round(total);
  };

  const addFood = (food) => {
    const calories = calculateCalories(food);
    if (calories > 0) {
      setFoods([...foods, { name: food, calories }]);
    }
  };

  const totalCalories = foods.reduce((a, b) => a + b.calories, 0);

  return (
    <>
      <div className="app-container">
        <h1>🥗 Calorie Tracker</h1>

        <BMI setGoal={setGoal} />
        <FoodInput addFood={addFood} />
        <FoodList foods={foods} />

        <h3>Total Calories: {totalCalories}</h3>
        <h4>Daily Goal: {goal}</h4>
      </div>

      {/* Identity fixed bottom-right */}
      <div className="identity">
        <div><strong>Risalath</strong></div>
        <div>📧 nprisalath@gmail.com</div>
        <a
          href="https://github.com/yourgithub"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </>
  );
}

export default App;
