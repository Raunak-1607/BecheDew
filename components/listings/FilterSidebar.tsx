"use client";

import { useState } from "react";
import { useApiData } from "@/hooks/use-api-data";

type FilterCategory = { _id: string; name: string; slug: string };

export type Filters = {
  category: string;
  minPrice: string;
  maxPrice: string;
  condition: string;
  location: string;
};

const conditions: [string, string][] = [
  ["", "All Conditions"],
  ["new", "New"],
  ["like-new", "Like-New"],
  ["used", "Used"],
  ["refurbished", "Refurbished"],
];

const divisions = [
  "Dhaka",
  "Chattogram",
  "Cumilla",
  "Rajshahi",
  "Khulna",
  "Barishal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const headingClass = "mb-2.5 text-[13.5px] font-bold text-[#0F172A]";
const optionClass =
  "flex cursor-pointer items-center gap-2 py-1 text-[13.5px] text-[#475569]";
const inputClass =
  "h-10 w-full rounded-[10px] border border-[#E2E8F0] bg-[#F1F5F9] px-3 text-[13px] text-[#0F172A] focus:border-[#0D7A6F] focus:bg-white focus:outline-none";

type FilterSidebarProps = {
  initial: Filters;
  onApply: (filters: Filters) => void;
  onClear: () => void;
};

const FilterSidebar = ({ initial, onApply, onClear }: FilterSidebarProps) => {
  const categories = useApiData<FilterCategory[]>("/categories");
  const [selected, setSelected] = useState(
    initial.category.split(",").filter(Boolean)
  );

  const toggle = (slug: string) =>
    setSelected((current) =>
      current.includes(slug)
        ? current.filter((item) => item !== slug)
        : [...current, slug]
    );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const read = (key: string) => String(form.get(key) || "").trim();
    onApply({
      category: selected.join(","),
      minPrice: read("minPrice"),
      maxPrice: read("maxPrice"),
      condition: read("condition"),
      location: read("location"),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
    >
      <h2 className="text-[16px] font-bold text-[#0F172A]">Filter Listings</h2>

      <fieldset>
        <legend className={headingClass}>Category</legend>
        {(categories.data ?? []).map((category) => (
          <label key={category._id} className={optionClass}>
            <input
              type="checkbox"
              checked={selected.includes(category.slug)}
              onChange={() => toggle(category.slug)}
              className="size-3.5 accent-[#0D7A6F]"
            />
            {category.name}
          </label>
        ))}
        {categories.error && (
          <p className="text-[12.5px] text-[#B91C1C]">
            Categories could not be loaded.
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend className={headingClass}>Price Range (BDT)</legend>
        <div className="flex gap-2">
          <input
            name="minPrice"
            type="number"
            min={0}
            aria-label="Minimum price"
            placeholder="Min"
            defaultValue={initial.minPrice}
            onWheel={(e) => e.currentTarget.blur()}
            className={inputClass}
          />
          <input
            name="maxPrice"
            type="number"
            min={0}
            aria-label="Maximum price"
            placeholder="Max"
            defaultValue={initial.maxPrice}
            onWheel={(e) => e.currentTarget.blur()}
            className={inputClass}
          />
        </div>
      </fieldset>

      <fieldset>
        <legend className={headingClass}>Condition</legend>
        {conditions.map(([value, label]) => (
          <label key={value} className={optionClass}>
            <input
              type="radio"
              name="condition"
              value={value}
              defaultChecked={initial.condition === value}
              className="size-3.5 accent-[#0D7A6F]"
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="location" className={`block ${headingClass}`}>
          Location
        </label>
        <select
          id="location"
          name="location"
          defaultValue={initial.location}
          className={inputClass}
        >
          <option value="">All Bangladesh</option>
          {divisions.map((division) => (
            <option key={division} value={division}>
              {division}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          className="h-10 cursor-pointer rounded-[10px] bg-[#0D7A6F] px-5 text-[13.5px] font-semibold text-white hover:bg-[#095C54]"
        >
          Apply Filters
        </button>
        <button
          type="button"
          onClick={() => {
            setSelected([]);
            onClear();
          }}
          className="cursor-pointer text-[13px] font-semibold text-[#0D7A6F] hover:underline"
        >
          Clear
        </button>
      </div>
    </form>
  );
};

export default FilterSidebar;
