// lib/data/category.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
    { next: { revalidate: 60 } }
  );

  const data = await res.json();

  return data.categories.map((c: any) => ({
    id: c.idCategory,
    name: c.strCategory,
    image: c.strCategoryThumb,
  }));
}