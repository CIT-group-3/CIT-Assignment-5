import { useState, useEffect } from "react";
import "./App.css";

const QUERY = "spielberg";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function App() {
  const [persons, setPersons] = useState([]);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/search/person?query=${QUERY}&api_key=${API_KEY}`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data.results.map((person) => person.name));
        setPersons(data.results);
      });
  }, []);

  return (
    <>
      <h1>Persons</h1>
      <p>Found {persons.length} persons</p>
    </>
  );
}

export default App;
