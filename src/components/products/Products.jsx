
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FiShoppingBag, FiPackage } from "react-icons/fi";

import ProductCard from "../shared/ProductCard";
import Filter from "./Filter";
import Loader from "../shared/Loader";
import Paginations from "../shared/Paginations";
import ErrorPage from "../shared/ErrorPage";

import { fetchCategories } from "../../store/action";
import useProductFilter from "../../hooks/useProductFilter";

const Products = () => {
  const dispatch = useDispatch();

  const { products, pagination } = useSelector(
    (state) => state.products
  );

  // Categories are maintained by categoryReducer, not ProductReducer.
  const { categories } = useSelector(
    (state) => state.category
  );

  const { isLoading, errorMessage } = useSelector(
    (state) => state.errors
  );

  // Fetch products whenever the URL filters change.
  useProductFilter();

  // Load category options for the storefront selector.
  useEffect(() => {
    dispatch(fetchCategories("pageNumber=0&pageSize=100"));
  }, [dispatch]);

  const totalProducts = pagination?.totalElements ?? 0;
  const totalPages = pagination?.totalPages ?? 0;

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <div className="mx-auto w-full max-w-[1600px] px-4 pt-8 sm:px-6 lg:px-10 lg:pt-12">

        {/* Page heading */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 px-6 py-9 text-white shadow-lg sm:px-10 sm:py-12">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-blue-100">
              <FiShoppingBag size={14} />
              OUR COLLECTION
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Find products you'll love.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Explore our collection, discover great products,
              and find exactly what you are looking for.
            </p>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-32 right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        </section>

        {/* Search and filters */}
        <Filter categories={categories || []} />

        {/* Results heading */}
        <section className="mb-5 mt-9 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-blue-600">
              Storefront
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Explore products
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Browse our latest collection and available products.
            </p>
          </div>

          {!isLoading && !errorMessage && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm">
              <FiPackage size={16} className="text-blue-600" />
              {totalProducts} {totalProducts === 1 ? "product" : "products"}
            </div>
          )}
        </section>

        {/* Product results */}
        {isLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-white">
            <Loader text="Finding products..." />
          </div>
        ) : errorMessage ? (
          <ErrorPage errorMessage={errorMessage} />
        ) : products?.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {products.map((item) => (
                <ProductCard
                  key={item.productId}
                  {...item}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-10 flex justify-center rounded-2xl border border-slate-200 bg-white px-3 py-5 shadow-sm">
                <Paginations
                  numberOfPage={totalPages}
                  totalProducts={totalProducts}
                />
              </div>
            )}
          </>
        ) : (
          <div className="flex min-h-[340px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <FiPackage size={30} />
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              No products found
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
              We couldn't find products matching your search or
              selected category. Try changing your filters.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Products;
