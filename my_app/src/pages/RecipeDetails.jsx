import { useParams } from "react-router-dom";
import recipes from "../data/recipes";

function RecipeDetails() {

  const { id } = useParams();

  const recipe = recipes.find(
    (item) => item.id == id
  );

  if (!recipe) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold text-red-500">
          Recipe Not Found
        </h1>
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-orange-50 py-10 px-4">

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-[400px] object-cover"
        />

        <div className="p-8">

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">

            <div>

              <h1 className="text-4xl font-bold text-gray-800">
                {recipe.title}
              </h1>

              <p className="text-gray-500 mt-2 text-lg">
                Delicious homemade recipe
              </p>

            </div>

            <div className="flex gap-4">

              <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold">
                🍴 {recipe.category}
              </span>

              <span className="bg-red-100 text-red-500 px-4 py-2 rounded-full font-semibold">
                ⏱ {recipe.time}
              </span>

            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-10 mt-10">

            <div>

              <h2 className="text-2xl font-bold text-gray-800 mb-5">
                Ingredients
              </h2>

              <ul className="space-y-3">

                {recipe.ingredients.map((item, index) => (

                  <li
                    key={index}
                    className="bg-orange-100 px-4 py-3 rounded-xl text-gray-700 font-medium"
                  >
                    ✅ {item}
                  </li>

                ))}

              </ul>

            </div>

            <div>

              <h2 className="text-2xl font-bold text-gray-800 mb-5">
                Cooking Steps
              </h2>

              <ol className="space-y-4">

                {recipe.steps.map((step, index) => (

                  <li
                    key={index}
                    className="bg-gray-100 p-4 rounded-xl text-gray-700 leading-relaxed"
                  >
                    <span className="font-bold text-orange-500">
                      {index + 1}.
                    </span>{" "}
                    {step}
                  </li>

                ))}

              </ol>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RecipeDetails;