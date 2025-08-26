import React, { useEffect, useState } from "react";
import "./App.css";

// this is the API Endpoint for fetching the data
// Note: the API URL is correct and should not be changed
const API_URL = "https://thronesapi.com/api/v2/Characters";

function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch characters
  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        const data = await res.json();
        setCharacters(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) return <p className="status">Loading characters...</p>;
  if (error) return <p className="status error">Error: {error}</p>;

  return (
    <div className="app">
      <h1>Game of Thrones Characters</h1>
      <CharacterList characters={characters} />
    </div>
  );
}

// Separate component for the list
function CharacterList({ characters }) {
  return (
    <ul className="character-list">
      {characters.map((char) => (
        <CharacterCard key={char.id} character={char} />
      ))}
    </ul>
  );
}

// Separate component for each card
function CharacterCard({ character }) {
  return (
    <li className="character-card">
      <img src={character.imageUrl} alt={`${character.fullName}`} />
      <h2>{character.fullName}</h2>
      <p>Title: {character.title}</p>
      <p>House: {character.family}</p>
    </li>
  );
}

export default App;
