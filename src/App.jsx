import { useState } from "react";
import { fetchCountries } from "./api.js";
import Itinerary from "./Components/Itinerary/Itinerary.jsx";
import styles from "./App.module.css";

const getRandomCountries = (countryList, count = 10) => {
  const result = [];
  while (result.length < count && result.length < countryList.length) {
    const random = countryList[Math.floor(Math.random() * countryList.length)];
    if (!result.includes(random)) {
      result.push(random);
    }
  }
  return result;
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [notesByCountry, setNotesByCountry] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateItinerary = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetchCountries();
      setCountries(getRandomCountries(response));
      setNotesByCountry({});
    } catch {
      setError("Couldn't load countries. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(countries);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setCountries(items);
  };

  const removeCountry = (name) => {
    setCountries((prev) => prev.filter((country) => country.name !== name));
  };

  const addNote = (countryName, note) => {
    setNotesByCountry((prev) => ({
      ...prev,
      [countryName]: [...(prev[countryName] ?? []), note],
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.containerInner}>
        <h1 className={styles.heading}>Travel Itinerary</h1>
        {error && <p className={styles.error}>{error}</p>}
        <Itinerary
          countries={countries}
          notesByCountry={notesByCountry}
          removeCountry={removeCountry}
          addNote={addNote}
          handleOnDragEnd={handleOnDragEnd}
        />
        <button className={styles.generateButton} onClick={generateItinerary} disabled={loading}>
          {loading ? "Generating…" : "Generate Random Itinerary"}
        </button>
      </div>
    </div>
  );
};

export default App;
