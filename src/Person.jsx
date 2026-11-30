function Person({ person }) {
  return (
    <div>
      <h2>{person.name}</h2>
      <p>Known for: {person.known_for_department}</p>
    </div>
  );
}

export default Person;
