import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {

  const addToFavorites = () => {

    const oldFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyExists = oldFavorites.find(
      (item) => item.id === recipe.id
    );

    if (!alreadyExists) {

      oldFavorites.push(recipe);

      localStorage.setItem(
        "favorites",
        JSON.stringify(oldFavorites)
      );

      alert("Added to Favorites");

    } else {

      alert("Recipe already exists in Favorites");

    }
  };

  return (

    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

      <div className="overflow-hidden">

        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-56 object-cover hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-5">

        <h2 className="text-2xl font-bold text-gray-800">
          {recipe.title}
        </h2>

        <div className="flex justify-between items-center mt-3">

          <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
            {recipe.category}
          </span>

          <span className="text-gray-500 text-sm">
            ⏱ {recipe.time}
          </span>

        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-5">

          <Link
            to={`/recipe/${recipe.id}`}
            className="w-full"
          >

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg font-semibold transition duration-300">
              View Recipe
            </button>

          </Link>

          <button
            onClick={addToFavorites}
            className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition duration-300"
          >
            ❤ Favorite
          </button>

        </div>

      </div>

    </div>
  );
}

export default RecipeCard;