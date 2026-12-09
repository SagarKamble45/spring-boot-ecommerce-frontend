import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FiAlertCircle,
  FiArrowRight,
  FiAward,
  FiHeadphones,
  FiLayers,
  FiPercent,
  FiRefreshCw,
  FiRotateCcw,
  FiShield,
  FiShoppingBag,
  FiTrendingUp,
  FiTruck,
} from "react-icons/fi";

import HeroBanner from "./HeroBanner";
import { fetchProducts } from "../../store/action";
import ProductCard from "../shared/ProductCard";
import Loader from "../shared/Loader";

const STORE_PERKS = [
  {
    icon: FiTruck,
    title: "Free Express Delivery",
    subtitle: "On all orders above ₹499",
  },
  {
    icon: FiRotateCcw,
    title: "7-Day Easy Returns",
    subtitle: "Hassle-free doorstep pickup",
  },
  {
    icon: FiShield,
    title: "100% Secure Checkout",
    subtitle: "Protected UPI & card payments",
  },
  {
    icon: FiHeadphones,
    title: "Dedicated Support",
    subtitle: "Fast help whenever you need it",
  },
];

function Home() {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState("All");

  const { products = [] } = useSelector((state) => state.products);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // Dynamically derive unique categories from loaded products (if available)
  const categories = useMemo(() => {
    const names = products
      .map((p) => p?.category?.categoryName || p?.categoryName)
      .filter(Boolean);
    return ["All", ...Array.from(new Set(names)).slice(0, 6)];
  }, [products]);

  const filteredFeatured = useMemo(() => {
    if (activeCategory === "All") {
      return products.slice(0, 8);
    }
    return products
      .filter(
        (p) =>
          (p?.category?.categoryName || p?.categoryName) === activeCategory
      )
      .slice(0, 8);
  }, [products, activeCategory]);

  const moreToExplore = useMemo(() => products.slice(8, 12), [products]);

  return (
    <main className="min-h-screen bg-white pb-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-6 sm:px-6 lg:px-8 lg:pt-8">
        {/* 1. Editorial Hero Carousel */}
        <section>
          <HeroBanner />
        </section>

        {/* 2. Curated & Trending Products Shelf with Interactive Category Pills */}
        <section>
          <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-3.5 py-1 text-xs font-semibold text-blue-600">
                <FiTrendingUp size={13} />
                <span>Trending Now</span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Featured Collection
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Handpicked bestsellers and everyday essentials curated for you
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-blue-100 bg-[#F4F7FF] px-5 text-xs font-semibold text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white md:self-auto"
            >
              <span>View All Products</span>
              <FiArrowRight size={14} />
            </Link>
          </div>

          {/* Category Filter Pills (shown when product categories exist) */}
          {categories.length > 1 && (
            <div className="mb-7 flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                <FiLayers size={13} className="text-blue-600" />
                <span>Browse:</span>
              </span>

              {categories.map((category) => {
                const isSelected = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`h-9 rounded-full px-4 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-600/20"
                        : "border border-slate-200/80 bg-[#F4F7FF]/60 text-slate-600 hover:border-blue-200 hover:bg-[#F4F7FF] hover:text-blue-600"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}

          {/* Product Grid States */}
          {isLoading ? (
            <div className="py-12">
              <Loader />
            </div>
          ) : errorMessage ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-[#F4F7FF]/60 px-6 py-14 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100/80 text-rose-600">
                <FiAlertCircle size={22} />
              </div>

              <h3 className="text-base font-extrabold text-slate-900">
                Unable to load products
              </h3>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                {errorMessage}
              </p>

              <button
                type="button"
                onClick={() => dispatch(fetchProducts())}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-blue-600 px-5 text-xs font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 cursor-pointer"
              >
                <FiRefreshCw size={13} />
                <span>Try Again</span>
              </button>
            </div>
          ) : filteredFeatured.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-blue-200 bg-[#F4F7FF]/50 px-6 py-12 text-center">
              <p className="text-sm font-bold text-slate-900">
                No products found in &ldquo;{activeCategory}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="mt-3 inline-flex h-9 items-center rounded-full bg-blue-600 px-4 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredFeatured.map((item, index) => (
                <ProductCard
                  key={item?.productId ?? item?.id ?? index}
                  {...item}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. Mid-Page Storefront Promo Banner */}
        <section className="relative overflow-hidden rounded-3xl border border-blue-100/80 bg-gradient-to-r from-[#F2F6FF] via-[#F7FAFF] to-[#EEF4FF] p-7 sm:p-10 lg:px-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1 text-xs font-semibold text-white shadow-2xs">
                <FiPercent size={12} />
                <span>Limited-Time Storefront Offer</span>
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Free doorstep delivery on orders of{" "}
                <span className="text-blue-600">₹499 or more</span>
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
                Build your cart with top-rated essentials and enjoy zero
                shipping fees plus instant, secure checkout.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/products"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-blue-600 px-7 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:bg-blue-700 active:scale-[0.98]"
              >
                <FiShoppingBag size={16} />
                <span>Start Shopping</span>
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-blue-200/25 blur-3xl" />
        </section>

        {/* 4. Secondary Shelf: More to Explore (renders if catalog has > 8 items) */}
        {!isLoading && !errorMessage && moreToExplore.length > 0 && (
          <section>
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-[#F4F7FF] px-3.5 py-1 text-xs font-semibold text-blue-600">
                  <FiAward size={13} />
                  <span>More To Discover</span>
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Popular Across the Store
                </h2>
              </div>

              <Link
                to="/products"
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-blue-100 bg-[#F4F7FF] px-5 text-xs font-semibold text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white sm:self-auto"
              >
                <span>Browse Full Catalog</span>
                <FiArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {moreToExplore.map((item, index) => (
                <ProductCard
                  key={item?.productId ?? item?.id ?? index}
                  {...item}
                />
              ))}
            </div>
          </section>
        )}

        {/* 5. Storefront Value Pillars Strip */}
        <section className="rounded-3xl border border-slate-200/80 bg-[#F4F7FF]/60 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STORE_PERKS.map((perk) => {
              const Icon = perk.icon;

              return (
                <div
                  key={perk.title}
                  className="flex items-center gap-4 rounded-2xl border border-blue-100/80 bg-white p-4 shadow-2xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F4F7FF] text-blue-600">
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {perk.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {perk.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;