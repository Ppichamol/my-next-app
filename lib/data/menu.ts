export type MenuItem = {
  id: string;
  name: string;
  image: string;
  price: number;
};

export type Category = {
  id: string;
  name: string;
  image: string;
};

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await res.json();

  return data.categories.map((category: any) => ({
    id: category.idCategory,
    name: category.strCategory,
    image: category.strCategoryThumb,
  }));
}

export async function getMenuItemsByCategory(
  category: string
): Promise<MenuItem[]> {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`,
    {
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch menu items");
  }

  const data = await res.json();

  if (!data.meals) return [];

  return data.meals.map((meal: any) => ({
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    price: Math.floor(Math.random() * 200) + 80,
  }));
}