import { useState, useEffect } from "react";

const DAILY_GOAL = 1600;

function CalorieTracker() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("calories");
    return saved ? JSON.parse(saved) : [];
  });
  const [foodName, setFoodName] = useState("");
  const [foodKcal, setFoodKcal] = useState("");
  const totalKcal = entries.reduce((sum, entry) => sum + entry.kcal, 0);

  useEffect(() => {
    localStorage.setItem("calories", JSON.stringify(entries));
  }, [entries]);

  function handleAdd() {
    if (!foodName || !foodKcal) return;
    const newEntry = {
      id: Date.now(),
      name: foodName,
      kcal: Number(foodKcal),
    };
    setEntries([...entries, newEntry]);
    setFoodName("");
    setFoodKcal("");
  }

  function handleRemove(id) {
    setEntries(entries.filter((entry) => entry.id !== id));
  }

  return (
    <div>
      <h1>Tracker de calorías</h1>
      <p>Objetivo diario: {DAILY_GOAL} kcal</p>
      <input
        type="text"
        value={foodName}
        onChange={(e) => setFoodName(e.target.value)}
        placeholder="Alimento"
      />
      <input
        value={foodKcal}
        onChange={(e) => setFoodKcal(e.target.value)}
        placeholder="kcal"
        type="number"
      />
      <button onClick={handleAdd}>Añadir</button>
      <p>Alimentos añadidos: {entries.length}</p>
      <p>Total: {totalKcal} kcal</p>
      <p>Restantes: {DAILY_GOAL - totalKcal} kcal</p>

      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            {entry.name} — {entry.kcal} kcal
            <button onClick={() => handleRemove(entry.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CalorieTracker;
