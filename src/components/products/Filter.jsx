import { useEffect, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCheck,
  FiChevronDown,
  FiRefreshCw,
  FiSearch,
  FiTag,
  FiX,
} from "react-icons/fi";
import { useSearchParams } from "react-router-dom";

const Filter = ({ categories = [] }) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const keyword = searchParams.get("keyword") || "";
  const selectedCategory = searchParams.get("category") || "all";
  const sortOrder = searchParams.get("sortby") || "asc";

  const [searchTerm, setSearchTerm] = useState(keyword);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Sync search input with URL changes
  useEffect(() => {
    setSearchTerm(keyword);
  }, [keyword]);

  // Debounce search updates in URL
  useEffect(() => {
    const normalizedSearch = searchTerm.trim();

    if (normalizedSearch === keyword.trim()) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      const nextParams = new URLSearchParams(searchParams);

      if (normalizedSearch) {
        nextParams.set("keyword", normalizedSearch);
      } else {
        nextParams.delete("keyword");
      }

      nextParams.set("page", "1");
      setSearchParams(nextParams);
    }, 450);

    return () => clearTimeout(timeoutId);
  }, [searchTerm, keyword, searchParams, setSearchParams]);

  // Close category dropdown on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setCategoryOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setCategoryOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleSelectCategory = (value) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", value);
    }

    nextParams.set("page", "1");
    setSearchParams(nextParams);
    setCategoryOpen(false);
  };

  const toggleSortOrder = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("sortby", sortOrder === "asc" ? "desc" : "asc");
    nextParams.set("page", "1");
    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSearchParams({});
    setCategoryOpen(false);
  };

  const hasActiveFilters =
    Boolean(keyword) || selectedCategory !== "all" || sortOrder !== "asc";

  return (
    <section className="rounded-3xl border border-slate-200/90 bg-white p-3.5 shadow-sm shadow-blue-950/[0.03] sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        {/* Left: Full-Width Search Input (Fills all space up to Categories button) */}
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-2xs">
            <FiSearch size={15} />
          </span>

          <input
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search products by name..."
            aria-label="Search products"
            className="h-12 w-full rounded-full border border-slate-200 bg-[#F4F7FF] pl-12 pr-10 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-blue-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />

          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-200/80 text-slate-600 transition hover:bg-blue-100 hover:text-blue-600 cursor-pointer"
            >
              <FiX size={15} />
            </button>
          )}
        </div>

        {/* Right: 3 Action Buttons */}
        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-nowrap">
          {/* 1. Scrollable Categories Dropdown Button */}
          <div ref={dropdownRef} className="relative flex-1 sm:flex-initial">
            <button
              type="button"
              onClick={() => setCategoryOpen((prev) => !prev)}
              aria-expanded={categoryOpen}
              className={`inline-flex h-12 w-full items-center justify-between gap-2.5 rounded-full border px-5 text-sm font-semibold transition sm:w-auto sm:min-w-[170px] cursor-pointer ${
                selectedCategory !== "all"
                  ? "border-blue-200 bg-blue-50 text-blue-600"
                  : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-[#F4F7FF]"
              }`}
            >
              <span className="flex items-center gap-2 truncate">
                <FiTag size={15} className="shrink-0 text-blue-600" />
                <span className="truncate">
                  {selectedCategory === "all" ? "Categories" : selectedCategory}
                </span>
              </span>
              <FiChevronDown
                size={16}
                className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                  categoryOpen ? "rotate-180 text-blue-600" : ""
                }`}
              />
            </button>

            {categoryOpen && (
              <div className="absolute right-0 z-30 mt-2 w-60 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/10">
                <div className="max-h-60 overflow-y-auto overscroll-contain pr-0.5">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory("all")}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition cursor-pointer ${
                      selectedCategory === "all"
                        ? "bg-blue-50 font-semibold text-blue-600"
                        : "text-slate-700 hover:bg-[#F4F7FF]"
                    }`}
                  >
                    <span>All Categories</span>
                    {selectedCategory === "all" && <FiCheck size={15} />}
                  </button>

                  {categories.map((item) => {
                    const isSelected = selectedCategory === item.categoryName;
                    return (
                      <button
                        key={item.categoryId}
                        type="button"
                        onClick={() => handleSelectCategory(item.categoryName)}
                        className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition cursor-pointer ${
                          isSelected
                            ? "bg-blue-50 font-semibold text-blue-600"
                            : "text-slate-700 hover:bg-[#F4F7FF]"
                        }`}
                      >
                        <span className="truncate">{item.categoryName}</span>
                        {isSelected && <FiCheck size={15} className="shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 2. Price Filter Button */}
          <button
            type="button"
            onClick={toggleSortOrder}
            className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition sm:flex-initial cursor-pointer ${
              sortOrder === "desc"
                ? "border-blue-200 bg-blue-50 text-blue-600"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-[#F4F7FF]"
            }`}
          >
            {sortOrder === "asc" ? (
              <FiArrowUp size={15} className="text-blue-600" />
            ) : (
              <FiArrowDown size={15} className="text-blue-600" />
            )}
            <span>Price: {sortOrder === "asc" ? "Low to High" : "High to Low"}</span>
          </button>

          {/* 3. Clear Filter Button */}
          <button
            type="button"
            onClick={clearFilters}
            disabled={!hasActiveFilters}
            className={`inline-flex h-12 items-center justify-center gap-1.5 rounded-full border px-5 text-sm font-semibold transition ${
              hasActiveFilters
                ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                : "border-slate-200/70 bg-slate-50 text-slate-400 cursor-not-allowed"
            }`}
          >
            <FiRefreshCw size={14} />
            <span>Clear</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Filter;