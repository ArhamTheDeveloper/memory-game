import { useEffect, useState } from "react";
import Card from "./components/Card";

export default function App() {
  const [score, setScore] = useState(0);
  const [pokemonData, setPokemonData] = useState([]);
  const [chosenPokemons, setChosenPokemons] = useState([]);
  const [bestScore, setBestScore] = useState(0);

  const updateBestScore = () => {
    if (score > bestScore) {
      setBestScore(score);
    }
  };

  const fetchPokemonData = async () => {
    try {
      const res = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=18&offset=20"
      );
      const data = await res.json();
      // Fetch details for each Pokémon to get the image
      const detailedData = await Promise.all(
        data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default,
          };
        })
      );
      console.log(data);
      setPokemonData(detailedData);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Using fisher-yates shuffle algorithm
  const shufflePokemonData = () => {
    const shuffled = [...pokemonData];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setPokemonData(shuffled);
    setScore(score + 1);
  };

  useEffect(() => {
    fetchPokemonData();
  }, []);

  const onClickHandler = (pokemonName) => {
    if (chosenPokemons.includes(pokemonName)) {
      // Duplicate clicked, reset game
      // console.log("Resetting game!");
      setChosenPokemons([]);
      shufflePokemonData();
      setScore(0);
      updateBestScore();
    } else {
      // Unique click, update state and shuffle
      setChosenPokemons([...chosenPokemons, pokemonName]);
      shufflePokemonData();
    }
  };

  return (
    <div className="w-full min-h-screen bg-yellow-400">
      <div className="hero flex items-center justify-between">
        <h1 className="text-4xl font-bold pt-[1rem] pl-6">
          Pokemon Memory Game
        </h1>
        <div className="scores pt-[1rem] pr-6 font-bold">
          <p>Score {score}</p>
          <p>Best Score {bestScore}</p>
        </div>
      </div>
      <p className="font-bold pl-6 pt-4">
        Get points by clicking on an image but don't click on any more than
        once!
      </p>
      <div className="pokemon-container flex flex-wrap items-center justify-center mt-[3rem]">
        {pokemonData.map((pokemon) => (
          <div className="w-1/6 p-2" key={pokemon.name}>
            <Card
              pokemonName={pokemon.name}
              pokemonImage={pokemon.image}
              onClickHandler={onClickHandler}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// if (
//   // So this logic just check if the last two pokemons are same or not if they are same then it resets the score.
//   chosenPokemons[chosenPokemons.length - 2] ===
//   chosenPokemons[chosenPokemons.length - 1]
// ) {
//   console.log("Resetting game!");
//   setChosenPokemons([]);
//   setScore(0);
// }

// const shufflePokemonData = () => {
//   const shuffledPokemonData = [...pokemonData];
//   shuffledPokemonData.sort(() => 0.5 - Math.random());
//   setPokemonData(shuffledPokemonData);
//   setScore(score + 1);
// };
