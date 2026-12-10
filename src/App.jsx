import { useState } from "react";
import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";

function App() {
  const [onlyRunning, setOnlyRunning] = useState(false);
  const [sortByYear, setSortByYear] = useState(false);
  const [savedIds, setSavedIds] = useState([]);

  const toggleSave = id => {
    setSavedIds(
      savedIds.includes(id) ? savedIds.filter(savedId => savedId !== id) : [...savedIds, id]
    );
  };

  let shown = onlyRunning ? series.filter(show => !show.ended) : series;
  if (sortByYear) {
    shown = [...shown].sort((a, b) => a.startYear - b.startYear);
  }

  return (
    <>
      <Header platform={platform} count={series.length} savedCount={savedIds.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={onlyRunning ? "btn btn--active" : "btn"}
            onClick={() => setOnlyRunning(!onlyRunning)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={sortByYear ? "btn btn--active" : "btn"}
            onClick={() => setSortByYear(!sortByYear)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({shown.length})</h2>
        <SeriesList series={shown} savedIds={savedIds} onToggleSave={toggleSave} />
      </main>
    </>
  );
}

export default App;
