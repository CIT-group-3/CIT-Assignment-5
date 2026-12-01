import { useState, useEffect } from "react";
import "./App.css";

import Person from "./Person.jsx";
import KnownForMovie from "./KnownForMovie.jsx";
import ImagesFor from "./ImagesFor.jsx";

const QUERY = "spielberg";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function App() {
  const [persons, setPersons] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/search/person?query=${QUERY}&api_key=${API_KEY}`,
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setPersons(data.results);
      });
  }, []);

  return (
    <>
      <h1>Persons</h1>
      <p>Found {persons.length} persons</p>

      {persons.length > 0 && (
        <div>
          <p>
            Currently showing {index + 1} of {persons.length}
          </p>
          <Person person={persons[index]}></Person>
          <KnownForMovie movies={persons[index].known_for} />
          <ImagesFor personId={persons[index].id} />
          <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
            Previous
          </button>
          <button
            disabled={index === persons.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}

export default App;
