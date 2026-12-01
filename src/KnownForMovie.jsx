function KnownForMovie({ movies }) {
  return (
    <>
      <h2>Known for</h2>
      <ul>
        {movies.map((movie) => (
            <li key={movie.id}>
                <h3>{movie.title}</h3>
                <p>Released: {movie.release_date}</p>
                <p>{movie.overview}</p>
                <p></p>
            </li>
        ))}
      </ul>
    </>
  );
}

export default KnownForMovie;
