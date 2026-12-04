"use client";

import { useCallback, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

import { formatLocationName } from "@/app/lib/location";
import type { CareerOpening } from "./careerRoles";
import JobApplicationModal from "./JobApplicationModal";

interface CareerOpeningsProps {
  openings: readonly CareerOpening[];
  location: string;
  showLocation?: boolean;
}

export default function CareerOpenings({
  openings,
  location,
  showLocation = false,
}: CareerOpeningsProps) {
  const [selectedOpening, setSelectedOpening] =
    useState<CareerOpening | null>(null);
  const closeModal = useCallback(() => setSelectedOpening(null), []);
  const cityName = formatLocationName(location);

  return (
    <>
      <section
        aria-labelledby="current-job-openings-title"
        className="bg-white px-4 py-12 sm:px-6 md:py-16"
      >
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D99A00]">
              Hiring Now
            </p>
            <h2
              id="current-job-openings-title"
              className="mt-3 text-3xl font-bold text-[#142236] sm:text-4xl"
            >
              Current Job Openings
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {openings.map((opening) => (
              <article
                key={opening.title}
                className="flex h-full flex-col rounded-2xl border border-gray-200 border-l-4 border-l-[#03C35E] bg-white p-5 shadow-sm"
              >
                <h3
                  className={`text-lg font-bold text-[#142236] ${
                    showLocation
                      ? "border-b border-dashed border-slate-200 pb-3"
                      : ""
                  }`}
                >
                  {opening.title}
                </h3>

                {showLocation && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-[#142236]">
                    <span className="font-medium uppercase">Location:</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2 py-1 font-semibold text-[#527400]">
                      <FaMapMarkerAlt aria-hidden />
                      {cityName}
                    </span>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-xs text-[#142236]">
                  <span className="font-medium uppercase">
                    No. of positions:
                  </span>
                  <span className="rounded-md bg-amber-100 px-2.5 py-1 font-bold">
                    {opening.positions}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase text-[#142236]">
                    Skills
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-600">
                    {opening.skills.join(", ")}
                  </p>
                </div>

                <div className="mt-4 flex-1">
                  <p className="text-xs font-medium uppercase text-[#142236]">
                    Description
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {opening.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedOpening(opening)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#03C35E] px-4 py-3 text-sm font-semibold text-[#142236] transition-colors hover:bg-[#02ad53]"
                >
                  Apply Now <span aria-hidden>→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedOpening && (
        <JobApplicationModal
          opening={selectedOpening}
          location={location}
          onClose={closeModal}
        />
      )}
    </>
  );
}
