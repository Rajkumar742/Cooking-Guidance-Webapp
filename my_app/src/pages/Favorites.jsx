import { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    const storedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(storedFavorites);

  }, []);


  // remove function
  const removeFavorite = (id) => {

    const updatedFavorites =
      favorites.filter((recipe) => recipe.id !== id);

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  };



  return (
    <div className="p-5">

      <h1 className="text-3xl font-bold mb-5">
        Favorite Recipes
      </h1>

      {favorites.length === 0 ? (

        <p>No favorite recipes added.</p>

      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

          {favorites.map((recipe) => (

            <div key={recipe.id}>

              <RecipeCard recipe={recipe} />

              <button
                onClick={() => removeFavorite(recipe.id)}
                className="bg-red-500 text-white px-4 py-2 rounded mt-2 hover:bg-red-600"
              >
                Remove
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Favorites;