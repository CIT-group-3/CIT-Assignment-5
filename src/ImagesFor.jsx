
import { useState, useEffect } from "react";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

function ImagesFor({ personId }) {
  const [images, setImages] = useState([]);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/person/${personId}/images?api_key=${API_KEY}`,
    )
      .then((res) => res.json())
      .then((data) => {
        setImages(data.profiles.map((profile) => profile.file_path));
      });
  }, [personId]);

  return (
    <div>
      <h2>Images</h2>
      {images.map((imagePath) => (
        <img
          key={imagePath}
          src={`https://image.tmdb.org/t/p/w185${imagePath}`}
          alt="Person"
        />
      ))}
    </div>
  );
}

export default ImagesFor;
