// app/menu/page.tsx
import MenuSection from "@/components/MenuSection";
import { getCategories, getMenuItemsByCategory } from "@/lib/data/menu";

export default async function MenuPage() {
  const categories = await getCategories();

  const defaultCategory = "Seafood";
  const initialItems = await getMenuItemsByCategory(defaultCategory);

  return (
    <main className="py-10">
      <h1 className="mb-4 text-3xl font-bold text-white">Menu</h1>

      <MenuSection
        categories={categories}
        initialItems={initialItems}
        initialCategory={defaultCategory}
      />
    </main>
  );
}