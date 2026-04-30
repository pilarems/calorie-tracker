import { useState, useEffect } from "react";

const DAILY_GOAL = 1600;
function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}

function CalorieTracker() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem("calories");
    return saved ? JSON.parse(saved) : [];
  });
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("calories-history");
    return saved ? JSON.parse(saved) : {};
  });
  const [todayKey, setTodayKey] = useState(getTodayKey());
  const [view, setView] = useState("today");
  const [foodName, setFoodName] = useState("");
  const [foodKcal, setFoodKcal] = useState("");
  const totalKcal = entries.reduce((sum, entry) => sum + entry.kcal, 0);

  useEffect(() => {
    const lastDay = localStorage.getItem("calories-date");
    const today = getTodayKey();

    if (lastDay && lastDay !== today) {
      setHistory((prev) => {
        const updated = { ...prev, [lastDay]: entries };
        localStorage.setItem("calories-history", JSON.stringify(updated));
        return updated;
      });
      setEntries([]);
    }

    localStorage.setItem("calories-date", today);
  }, []);

  useEffect(() => {
    localStorage.setItem("calories-history", JSON.stringify(history));
  }, [history]);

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

      <button onClick={() => setView("today")}>HOY</button>
      <button onClick={() => setView("history")}>HISTORIAL</button>

      {view === "today" && (
        <div>
          <p>Objetivo Diario: {DAILY_GOAL} kcal</p>
          <input
            type="text"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            placeholder="Alimento"
          />
          <input
            type="number"
            value={foodKcal}
            onChange={(e) => setFoodKcal(e.target.value)}
            placeholder="kcal"
          />
          <button onClick={handleAdd}>Añadir</button>
          <p>Total: {totalKcal} kcal</p>
          <p>Restantes: {DAILY_GOAL - totalKcal} kcal</p>
          <ul>
            {entries.map((entry) => (
              <li key={entry.id}>
                {entry.name} — {entry.kcal} kcal
                <button onClick={() => handleRemove(entry.id)}> X</button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {view === "history" && (
        <div>
          <h2>Historial</h2>
          {Object.keys(history).length === 0 ? (
            <p>Aún no hay historial.</p>
          ) : (
            Object.keys(history)
              .sort((a, b) => b.localeCompare(a))
              .map((day) => (
                <div key={day}>
                  <h3>{day}</h3>
                  <p>
                    Total: {history[day].reduce((s, e) => s + e.kcal, 0)} kcal
                  </p>
                </div>
              ))
          )}
        </div>
      )}
    </div>
  );
}
export default CalorieTracker;
