// app/menu/components/MenuGrid.tsx
import { MenuItem } from "@/lib/data/menu";
import MenuCard from "@/components/ui/MenuCard";

export default function MenuGrid({ items }: { items: MenuItem[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-orange-200 bg-white p-8 text-center text-neutral-500">
        No menu items found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
}