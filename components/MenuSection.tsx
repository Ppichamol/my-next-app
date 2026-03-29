"use client";

import { useEffect, useState } from "react";
import CategoryList from "./CategoryList";
import MenuGrid from "./MenuGrid";
import { Category, MenuItem } from "@/lib/data/menu";

type Props = {
  categories: Category[];
  initialItems: MenuItem[];
  initialCategory: string;
};

export default function MenuSection({
  categories,
  initialItems,
  initialCategory,
}: Props) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeCategory === initialCategory) {
      setItems(initialItems);
      return;
    }

    const fetchItems = async () => {
      try {
        setLoading(true);

        const res = await fetch(
          `/api/menu?category=${encodeURIComponent(activeCategory)}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch filtered menu");
        }

        const data = await res.json();
        setItems(data.items);
      } catch (error) {
        console.error(error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [activeCategory, initialCategory, initialItems]);

  return (
    <section>
      <CategoryList
        items={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-neutral-900">
          {activeCategory}
        </h2>

        {loading && (
          <span className="text-sm text-neutral-500">Loading...</span>
        )}
      </div>

      <MenuGrid items={items} />
    </section>
  );
}