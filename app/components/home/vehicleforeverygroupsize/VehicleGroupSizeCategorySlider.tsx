"use client";

import { useRef, type ReactNode } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import type { VehicleGroupSizeItem } from "@/app/components/VehicleForEveryGroupSizeSelector";

export const CARS_AND_SUVS = "Cars & SUVs";
export const LUXURY_CARS_AND_VANS = "Luxury Cars & Vans";

export interface VehicleGroupSizeCategory {
  label: string;
  vehicles: VehicleGroupSizeItem[];
}

function getCategoryLabel(type?: string): string {
  const normalizedType = (type || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

  if (
    normalizedType === "cars suvs" ||
    normalizedType === "car suvs" ||
    normalizedType === "cars" ||
    normalizedType === "car" ||
    normalizedType === "suv" ||
    normalizedType === "suvs" ||
    normalizedType.includes("sedan") ||
    normalizedType.includes("hatchback")
  ) {
    return CARS_AND_SUVS;
  }

  return LUXURY_CARS_AND_VANS;
}

export function groupVehiclesByCategory(
  vehicles: VehicleGroupSizeItem[]
): VehicleGroupSizeCategory[] {
  const categories = new Map<string, VehicleGroupSizeItem[]>([
    [CARS_AND_SUVS, []],
    [LUXURY_CARS_AND_VANS, []],
  ]);

  vehicles.forEach((vehicle) => {
    const label = getCategoryLabel(vehicle.type);
    categories.get(label)?.push(vehicle);
  });

  return [...categories.entries()]
    .filter(([, items]) => items.length > 0)
    .map(([label, items]) => ({ label, vehicles: items }));
}

export default function VehicleGroupSizeCategorySlider({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollBy({
      left: direction * Math.max(slider.clientWidth * 0.8, 320),
      behavior: "smooth",
    });
  };

  return (
    <section aria-labelledby={`vehicle-category-${label.replace(/\s+/g, "-").toLowerCase()}`}>
      <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
        <h3
          id={`vehicle-category-${label.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-xl font-extrabold text-[#142236] sm:text-2xl"
        >
          {label}
        </h3>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={`Previous ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E3DD] bg-white text-[#142236] shadow-sm transition hover:border-[#03C35E] hover:text-[#03C35E]"
          >
            <IoIosArrowBack aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={`Next ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-white shadow-[0_8px_20px_rgba(3,195,94,0.25)] transition hover:bg-[#029C4C]"
          >
            <IoIosArrowForward aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6 xl:gap-9"
      >
        {children}
      </div>
    </section>
  );
}
