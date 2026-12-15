"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import type { VehicleGroupSizeItem } from "@/app/components/VehicleForEveryGroupSizeSelector";

export const CARS_AND_SUVS = "Cars & SUVs";
export const LUXURY_CARS_AND_VANS = "Luxury Cars & Vans";
export const TEMPO_TRAVELLER_AND_URBANIA = "Tempo Traveller & Urbania";
export const MINI_BUS_AND_LUXURY_BUS = "Mini Bus & Luxury Bus";
export const SLEEPER_BUS_AND_WASHROOM = "Sleeper Bus & Bus with Washroom";

export interface VehicleGroupSizeCategory {
  label: string;
  vehicles: VehicleGroupSizeItem[];
}

function normalizeCategoryValue(value?: string): string {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getCategoryLabel(type?: string, name?: string): string {
  const normalizedType = normalizeCategoryValue(type);
  const normalizedName = normalizeCategoryValue(name);

  const customType = type?.trim();
  if (customType) {
    if (
      normalizedType === "cars suvs" ||
      normalizedType === "car suv" ||
      normalizedType === "car suvs" ||
      normalizedType === "car" ||
      normalizedType === "cars" ||
      normalizedType === "suv" ||
      normalizedType === "suvs" ||
      normalizedType.includes("sedan") ||
      normalizedType.includes("hatchback")
    ) {
      return CARS_AND_SUVS;
    }

    if (
      normalizedType === "tempo traveller urbania" ||
      normalizedType === "tempo traveller and urbania" ||
      normalizedType.includes("tempo traveller") ||
      normalizedType.includes("urbania")
    ) {
      return TEMPO_TRAVELLER_AND_URBANIA;
    }

    if (
      normalizedType === "mini bus luxury bus" ||
      normalizedType === "mini bus and luxury bus" ||
      normalizedType.includes("mini bus") ||
      normalizedType.includes("luxury bus") ||
      normalizedType.includes("volvo") ||
      normalizedType.includes("bharat benz")
    ) {
      return MINI_BUS_AND_LUXURY_BUS;
    }

    if (
      normalizedType === "sleeper bus bus with washroom" ||
      normalizedType === "sleeper bus and bus with washroom" ||
      normalizedType.includes("sleeper") ||
      normalizedType.includes("washroom")
    ) {
      return SLEEPER_BUS_AND_WASHROOM;
    }

    if (
      normalizedType === "luxury cars vans" ||
      normalizedType === "luxury cars suvs vans" ||
      normalizedType === "luxury cars suvs" ||
      normalizedType === "luxury vans" ||
      normalizedType === "luxury car" ||
      normalizedType.includes("luxury cars vans") ||
      normalizedType.includes("luxury cars suvs") ||
      normalizedType.includes("luxury van") ||
      normalizedType.includes("mercedes") ||
      normalizedType.includes("sprinter")
    ) {
      return LUXURY_CARS_AND_VANS;
    }

    return customType;
  }

  if (
    normalizedType.includes("sleeper") ||
    normalizedType.includes("washroom") ||
    normalizedName.includes("sleeper") ||
    normalizedName.includes("washroom")
  ) {
    return SLEEPER_BUS_AND_WASHROOM;
  }

  if (
    normalizedType.includes("tempo") ||
    normalizedType.includes("urbania") ||
    normalizedName.includes("tempo") ||
    normalizedName.includes("urbania")
  ) {
    return TEMPO_TRAVELLER_AND_URBANIA;
  }

  if (
    normalizedType.includes("mini bus") ||
    normalizedType.includes("luxury bus") ||
    normalizedType.includes("volvo") ||
    normalizedType.includes("bharat benz") ||
    normalizedName.includes("mini bus") ||
    normalizedName.includes("luxury bus") ||
    normalizedName.includes("volvo") ||
    normalizedName.includes("bharat benz")
  ) {
    return MINI_BUS_AND_LUXURY_BUS;
  }

  if (
    normalizedType.includes("luxury") ||
    normalizedType.includes("mercedes") ||
    normalizedType.includes("sprinter") ||
    normalizedType.includes("van") ||
    normalizedName.includes("luxury") ||
    normalizedName.includes("mercedes") ||
    normalizedName.includes("sprinter") ||
    normalizedName.includes("van")
  ) {
    return LUXURY_CARS_AND_VANS;
  }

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

  if (
    normalizedName.includes("sedan") ||
    normalizedName.includes("hatchback") ||
    normalizedName.includes("suv") ||
    normalizedName.includes("innova") ||
    normalizedName.includes("ertiga") ||
    normalizedName.includes("dzire")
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
    [TEMPO_TRAVELLER_AND_URBANIA, []],
    [MINI_BUS_AND_LUXURY_BUS, []],
    [SLEEPER_BUS_AND_WASHROOM, []],
  ]);

  vehicles.forEach((vehicle) => {
    const label = getCategoryLabel(vehicle.type, vehicle.name);
    if (!categories.has(label)) {
      categories.set(label, []);
    }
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
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const updateScrollState = () => {
      const hasHorizontalOverflow =
        slider.scrollWidth > slider.clientWidth + 1;
      setCanScrollPrevious(hasHorizontalOverflow && slider.scrollLeft > 1);
      setCanScrollNext(
        hasHorizontalOverflow &&
          slider.scrollLeft < slider.scrollWidth - slider.clientWidth - 1
      );
    };

    updateScrollState();
    slider.addEventListener("scroll", updateScrollState, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateScrollState)
        : null;
    resizeObserver?.observe(slider);

    window.addEventListener("resize", updateScrollState);
    return () => {
      slider.removeEventListener("scroll", updateScrollState);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", updateScrollState);
    };
  }, [children]);

  const scroll = (direction: -1 | 1) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const firstCard = slider.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard?.getBoundingClientRect().width ?? 320;
    const styles = window.getComputedStyle(slider);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;

    slider.scrollBy({
      left: direction * (cardWidth + gap),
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
            disabled={!canScrollPrevious}
            aria-label={`Previous ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E3DD] bg-white text-[#142236] shadow-sm transition enabled:hover:border-[#03C35E] enabled:hover:text-[#03C35E] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <IoIosArrowBack aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canScrollNext}
            aria-label={`Next ${label} vehicles`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#03C35E] text-white shadow-[0_8px_20px_rgba(3,195,94,0.25)] transition enabled:hover:bg-[#029C4C] disabled:cursor-not-allowed disabled:bg-[#A8D9BC] disabled:shadow-none"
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
