
import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiGift,
  FiShoppingBag,
  FiTruck,
} from "react-icons/fi";
import { useSelector } from "react-redux";
import DeliveryIllustration from "./DeliveryIllustration";

const getCategory = (product) =>
  product?.category?.categoryName ||
  product?.categoryName ||
  "Featured";

const HeroProduct = ({ product, featured = false, index = 0 }) => {
  const category = getCategory(product);

  return (
    <Link
      to="/products"
      style={{ animationDelay: `${index * 100}ms` }}
      className={`hero-product-card group relative flex min-w-0 overflow-hidden rounded-[22px] border border-white/90 bg-white/90 shadow-[0_12px_35px_rgba(30,64,175,0.07)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-blue-200 hover:shadow-[0_20px_45px_rgba(30,64,175,0.13)] ${
        featured ? "row-span-2 flex-col p-3 sm:p-4" : "items-center gap-3 p-2.5 sm:gap-4 sm:p-3"
      }`}
    >
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[17px] bg-gradient-to-br from-[#F4F8FF] to-[#E8F1FF] ${
          featured
            ? "min-h-0 flex-1"
            : "h-[86px] w-[86px] sm:h-[105px] sm:w-[105px]"
        }`}
      >
        <div className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-full bg-blue-200/40 blur-2xl transition-transform duration-500 group-hover:scale-150" />

        <img
          src={product.image}
          alt={product.productName || "Product"}
          loading={index < 2 ? "eager" : "lazy"}
          className={`relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 ${
            featured ? "max-h-[245px] p-5 sm:p-7" : "p-2.5"
          }`}
        />

        {featured && (
          <span className="absolute bottom-3 right-3 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-600 shadow-sm backdrop-blur-md">
            Featured pick
          </span>
        )}
      </div>

      <div className={`min-w-0 ${featured ? "px-1 pb-1 pt-3" : "flex-1"}`}>
        <span className="inline-flex max-w-full items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-blue-600 sm:text-[10px]">
          <FiShoppingBag size={10} />
          <span className="truncate">{category}</span>
        </span>

        <h3
          className={`mt-2 font-extrabold leading-tight tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 ${
            featured
              ? "line-clamp-2 text-lg sm:text-xl"
              : "line-clamp-1 text-xs sm:text-sm"
          }`}
        >
          {product.productName}
        </h3>

        <p
          className={`mt-1.5 text-slate-500 ${
            featured
              ? "line-clamp-2 text-xs leading-5 sm:text-sm"
              : "line-clamp-2 text-[10px] leading-4 sm:text-xs sm:leading-[18px]"
          }`}
        >
          {product.description || "Explore this product and discover more details."}
        </p>

        {featured && (
          <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-blue-600 transition-all group-hover:gap-2">
            Explore product <FiArrowUpRight size={14} />
          </span>
        )}
      </div>

      {!featured && (
        <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-600 opacity-0 transition-all group-hover:opacity-100">
          <FiArrowUpRight size={13} />
        </span>
      )}
    </Link>
  );
};

const HeroBanner = () => {
  const { products = [] } = useSelector(
    (state) => state.products || {}
  );

  const featuredProducts = useMemo(
    () =>
      products
        .filter(
          (product) =>
            product?.productId &&
            product?.productName &&
            product?.image
        )
        .slice(0, 5),
    [products]
  );

  return (
    <section className="relative isolate overflow-hidden rounded-[28px] border border-blue-100 bg-gradient-to-br from-[#F8FBFF] via-[#EFF6FF] to-[#E5F0FF] shadow-[0_16px_55px_rgba(30,64,175,0.06)] sm:rounded-[34px]">
      <style>{`
        @keyframes heroFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes heroGlow {
          0%, 100% { opacity: .35; transform: scale(1); }
          50% { opacity: .65; transform: scale(1.12); }
        }

        .hero-product-card {
          animation: heroReveal .65s ease-out both;
        }

        .hero-copy {
          animation: heroReveal .75s ease-out both;
        }

        .hero-float {
          animation: heroFloat 6s ease-in-out infinite;
        }

        .hero-glow {
          animation: heroGlow 9s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-product-card,
          .hero-copy,
          .hero-float,
          .hero-glow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-28 -top-32 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
      <div className="hero-glow pointer-events-none absolute -bottom-40 right-[25%] h-96 w-96 rounded-full bg-sky-300/30 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8%] top-[-25%] h-[450px] w-[450px] rounded-full border border-blue-200/40" />
      <div className="pointer-events-none absolute right-[-3%] top-[-15%] h-[370px] w-[370px] rounded-full border border-dashed border-blue-200/50" />

      <div className="relative grid items-center gap-8 px-5 py-9 sm:px-9 sm:py-11 lg:min-h-[550px] lg:grid-cols-[0.88fr_1.12fr] lg:gap-7 lg:px-12 lg:py-12">
        {/* Left campaign content */}
        <div className="hero-copy relative z-10 mx-auto w-full max-w-[510px] text-center lg:mx-0 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-100/80 px-4 py-2 text-[11px] font-bold tracking-wide text-blue-700 shadow-sm sm:text-xs">
            <FiGift size={15} />
            Discover More. Shop Better.
          </div>

          <h1 className="mt-6 text-[40px] font-black leading-[1.05] tracking-[-0.055em] text-[#102653] sm:text-5xl lg:text-[56px] xl:text-[62px]">
            Good Finds.
            <span className="relative mt-1 block text-blue-600">
              Great Feelings.
              <svg
                viewBox="0 0 300 15"
                className="absolute -bottom-3 left-1/2 h-3 w-[78%] -translate-x-1/2 sm:left-0 sm:translate-x-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 10C78 1 211 1 296 9"
                  stroke="#FBBF24"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-[430px] text-sm font-medium leading-7 text-slate-600 sm:text-base lg:mx-0">
            From everyday essentials to little upgrades, find products
            you'll love — all in one place.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Link
              to="/products"
              className="group inline-flex h-[50px] items-center gap-3 rounded-full bg-blue-600 px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl active:translate-y-0"
            >
              Explore Products
              <FiArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/products"
              className="inline-flex h-[50px] items-center gap-2 rounded-full border-2 border-blue-200 bg-white/75 px-6 text-sm font-bold text-[#102653] transition-all duration-300 hover:border-blue-500 hover:bg-white hover:text-blue-600"
            >
              View Collection
            </Link>
          </div>

          {/* Benefits */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-left lg:justify-start">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <FiTruck size={18} />
              </span>
              <span className="text-[11px] font-bold leading-4 text-slate-600 sm:text-xs">
                Free Delivery
                <span className="block text-blue-600">On ₹499+</span>
              </span>
            </div>

            <span className="hidden h-9 w-px bg-blue-200 sm:block" />

            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <FiShoppingBag size={17} />
              </span>
              <span className="text-[11px] font-bold leading-4 text-slate-600 sm:text-xs">
                Real Products
                <span className="block text-blue-600">Fresh Finds</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right product showcase */}
        <div className="relative mx-auto w-full max-w-[620px] lg:max-w-none">
          <div className="hero-float pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/35 blur-3xl sm:h-[430px] sm:w-[430px]" />

          <div className="relative mb-4 flex items-center justify-between px-1 sm:px-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-blue-600">
                Handpicked for you
              </span>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                Discover something you'll love
              </p>
            </div>

            <span className="rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-[10px] font-bold text-blue-600 shadow-sm">
              {featuredProducts.length} products
            </span>
          </div>

          {featuredProducts.length > 0 ? (
            <div className="relative grid auto-rows-[135px] grid-cols-2 gap-3 sm:auto-rows-[158px] sm:gap-4">
              <HeroProduct
                product={featuredProducts[0]}
                featured
                index={0}
              />

              {featuredProducts.slice(1, 5).map((product, index) => (
                <HeroProduct
                  key={product.productId}
                  product={product}
                  index={index + 1}
                />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[26px] border border-blue-100 bg-white/70 px-6 text-center shadow-sm">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <FiShoppingBag size={25} />
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-slate-800">
                Discover our collection
              </h2>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
                Our products will appear here once they're loaded.
              </p>
              <Link
                to="/products"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-blue-600"
              >
                Browse products <FiArrowRight size={15} />
              </Link>
            </div>
          )}
          <div className="pointer-events-none absolute -right-3 top-[18%] hidden h-12 w-12 rounded-2xl border border-white bg-white/70 shadow-lg shadow-blue-900/5 sm:flex sm:items-center sm:justify-center">
            <FiGift className="text-blue-500" size={21} />
          </div>

          <div className="pointer-events-none absolute -bottom-4 left-[12%] hidden h-8 w-8 rounded-full bg-amber-300/80 shadow-lg shadow-amber-300/30 sm:block" />
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-blue-300 via-blue-600 to-sky-300" />
      
    </section>
  );
};

export default HeroBanner;
