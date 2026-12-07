import { Link, useParams } from "react-router";
import type { Recipe } from "../types";
import { useFetch } from "../Hooks/useFetch";

export function RecipeDetail() {
  const { id } = useParams();
  const {
    data: recipe,
    loading,
    error,
  } = useFetch<Recipe>(`https://dummyjson.com/recipes/${id}`);

  if (loading) return <p className="status"> Sæki uppskriftir</p>;

  if (error || !recipe) {
    return (
      <>
        <h1>Uppskrift fannst ekki</h1>
        <p>Engin uppskrift er til með þessu númeri : {id}</p>
        <Link to="/">Aftur á allar uppskriftir</Link>
      </>
    );
  }
  return (
    <>
      <h1>{recipe.name}</h1>
      <p className="meta">
        {recipe.cuisine} - {recipe.difficulty} - {""}
        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mín -{""}
        {recipe.servings} skammtar
      </p>
      <div className="detail">
        <img src={recipe.image} alt={recipe.name} />
      </div>
      <div>
        <h2>Hráefni</h2>
        <ul>
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </div>

      <div>
        <h2>Leiðbeiningar</h2>
        <ol>
          {recipe.instructions.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </div>
    </>
  );
}
