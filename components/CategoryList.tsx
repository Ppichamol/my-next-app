"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Category } from "@/lib/data/menu";

type Props = {
  items: Category[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
};

export default function CategoryList({
  items,
  activeCategory,
  onSelectCategory,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isPointerDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const movedRef = useRef(false);

  const [isDragging, setIsDragging] = useState(false);

  const beginDrag = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    isPointerDownRef.current = true;
    movedRef.current = false;
    startXRef.current = clientX;
    scrollLeftRef.current = container.scrollLeft;
    setIsDragging(false);
  };

  const moveDrag = (clientX: number) => {
    const container = containerRef.current;
    if (!container || !isPointerDownRef.current) return;

    const deltaX = clientX - startXRef.current;

    if (Math.abs(deltaX) > 5) {
      movedRef.current = true;
      setIsDragging(true);
    }

    container.scrollLeft = scrollLeftRef.current - deltaX;
  };

  const endDrag = () => {
    isPointerDownRef.current = false;
    setIsDragging(false);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    beginDrag(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    e.preventDefault();
    moveDrag(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    beginDrag(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current) return;
    moveDrag(e.touches[0].clientX);
  };

  const handleItemClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    categoryName: string
  ) => {
    if (movedRef.current) {
      e.preventDefault();
      return;
    }

    onSelectCategory(categoryName);
  };

  return (
    <div
      ref={containerRef}
      className={[
        "hide-scrollbar mb-6 overflow-x-auto",
        "touch-pan-x select-none snap-x snap-mandatory",
        isDragging ? "cursor-grabbing" : "cursor-grab",
      ].join(" ")}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={endDrag}
    >
      <div className="flex w-max gap-4">
        {items.map((item) => {
          const active = activeCategory === item.name;

          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleItemClick(e, item.name)}
              className={[
                "snap-start flex min-w-[120px] shrink-0 flex-col items-center gap-2 rounded-2xl border p-3 shadow-sm transition",
                active
                  ? "border-orange-500 bg-orange-50 ring-2 ring-orange-200"
                  : "border-orange-100 bg-white hover:shadow-md",
              ].join(" ")}
            >
              <div className="relative h-16 w-16">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="pointer-events-none object-contain"
                />
              </div>

              <p
                className={[
                  "text-center text-xs font-medium",
                  active ? "text-orange-600" : "text-neutral-800",
                ].join(" ")}
              >
                {item.name}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}