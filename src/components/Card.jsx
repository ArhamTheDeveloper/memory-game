export default function Card({ pokemonName, pokemonImage, onClickHandler }) {
  return (
    <div
      className="w-[10rem] h-[8rem] ml-5 rounded-xl bg-amber-700 flex flex-col items-center justify-center cursor-pointer hover:bg-amber-600 hover:shadow-2xl hover:scale-105 transition-all duration-300"
      onClick={() => onClickHandler(pokemonName)}
    >
      <img src={pokemonImage} alt="Pokemon Image" />
      <p className="text-xl font-bold">{pokemonName.toUpperCase()}</p>
    </div>
  );
}
