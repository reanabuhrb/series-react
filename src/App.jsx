import { platform, series } from "./data/series.js";
import Header from "./components/Header.jsx";
import SeriesCard from "./components/SeriesCard.jsx";

function App() {
  const codeRed = series[2];

  return (
    <>
      <Header platform={platform} count={series.length} />
      <SeriesCard
        title="Code Red"
        genre="Thriller"
        startYear={2020}
        creator="Noam Shalev"
        ended={true}
        nextYear={undefined}
        seasons={codeRed.seasons}
      />
    </>
  );
}

export default App;
