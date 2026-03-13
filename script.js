async function searchRecipe() {
    let input = document.getElementById("searchInput").value.trim();

    if (input === "") {
        alert("Please enter a recipe name!");
        return;
    }

    let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`;
    let recipesDiv = document.getElementById("recipes");
    recipesDiv.innerHTML = "<p>Loading recipes...</p>";

    try {
        let response = await fetch(url);
        let data = await response.json();

        recipesDiv.innerHTML = ""; // Clear previous results

        if (!data.meals) {
            recipesDiv.innerHTML = "<p>No recipes found. Try another search!</p>";
            return;
        }

        data.meals.forEach(meal => {
            recipesDiv.innerHTML += `
                <div class="recipe">
                    <h3>${meal.strMeal}</h3>
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                    <p><strong>Category:</strong> ${meal.strCategory}</p>
                    <p><strong>Area:</strong> ${meal.strArea}</p>
                    <details>
                        <summary>Ingredients & Instructions</summary>
                        <ul>
                            ${getIngredientsList(meal).map(ing => `<li>${ing}</li>`).join("")}
                        </ul>
                        <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
                    </details>
                </div>
            `;
        });

    } catch (error) {
        recipesDiv.innerHTML = "<p>Error fetching recipes. Try again later!</p>";
        console.error(error);
    }
}

// Helper function to get ingredients list
function getIngredientsList(meal) {
    let ingredients = [];
    for (let i = 1; i <= 20; i++) {
        let ingredient = meal[`strIngredient${i}`];
        let measure = meal[`strMeasure${i}`];
        if (ingredient && ingredient.trim() !== "") {
            ingredients.push(`${ingredient} - ${measure}`);
        }
    }
    return ingredients;
}