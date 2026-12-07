import { Link } from "react-router";
import type { Recipe } from "../types";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <li>
      <Link to={`/uppskrift/${recipe.id}`} className="card">
        <img src={recipe.image} alt={recipe.name} />
        <h2>{recipe.name}</h2>
        <p>
          {recipe.cuisine} - {recipe.difficulty}
        </p>
      </Link>
    </li>
  );
}
