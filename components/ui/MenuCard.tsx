import Image from "next/image";
import { MenuItem } from "@/lib/data/menu";

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className="text-base font-semibold text-neutral-900">
          {item.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-orange-600">
          ฿{item.price}
        </p>
      </div>
    </article>
  );
}