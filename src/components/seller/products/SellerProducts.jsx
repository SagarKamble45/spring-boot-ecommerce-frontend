import { useCallback, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";

import ProductsTable from "../../admin/products/ProductsTable";
import FeatureError from "../../admin/shared/FeatureError";
import EditProduct from "../../admin/products/EditProduct";

import useSellerProducts from "../hooks/useSellerProducts";

import SellerProductDeleteModal from "./SellerProductDeleteModal";

import {
  deleteSellerProduct,
  createSellerProduct,
  updateSellerProduct,
  fetchCategoryOptions,
} from "../../../store/action";
import AddProductModal from "../../admin/products/AddProductModel";

function SellerProducts() {
  const [addOpen, setAddOpen] = useState(false);
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const [deletingProduct, setDeletingProduct] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const {
    sellerProducts = [],
    sellerPagination = {},
    sellerProductsLoading,
    sellerProductsError,
  } = useSelector((state) => state.products);

  const {
    categoryOptions = [],
    categoryOptionsLoading,
    categoryOptionsError,
  } = useSelector((state) => state.category);

  const { refresh } = useSellerProducts();

  const [editing, setEditing] = useState(null);

  // Load public categories for the category filter.
  useEffect(() => {
    if (categoryOptions.length === 0) {
      dispatch(fetchCategoryOptions());
    }
  }, [dispatch, categoryOptions.length]);

  // Convert categories into the format expected by ProductsTable.
  const tableCategoryOptions = useMemo(
    () =>
      categoryOptions
        .map((category) => ({
          value: category.categoryName,
          label: category.categoryName,
        }))
        .filter((category) => category.value)
        .sort((a, b) => a.label.localeCompare(b.label)),
    [categoryOptions],
  );

  // Keep filters in the URL and reset pagination when filters change.
  const handleFilterChange = useCallback(
    ({ search, category, status }) => {
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);

        const setOrRemove = (key, value) => {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        };

        setOrRemove("keyword", search);
        setOrRemove("category", category);
        setOrRemove("status", status);

        next.set("page", "0");

        return next;
      });
    },
    [setSearchParams],
  );

  const initialFilters = useMemo(
    () => ({
      search: searchParams.get("keyword") ?? "",
      category: searchParams.get("category") ?? "",
      status: searchParams.get("status") ?? "",
    }),
    // The table initializes its filters on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const handleDelete = (product) => {
    setDeletingProduct(product);
  };

  const handleConfirmDelete = async (product) => {
    try {
      setIsDeleting(true);

      const deleted = await dispatch(deleteSellerProduct(product, toast));

      if (!deleted) return;

      setDeletingProduct(null);

      const currentPage = Number(searchParams.get("page") ?? 0);

      // Move to the previous page if the last product was deleted.
      if (sellerProducts.length === 1 && currentPage > 0) {
        setSearchParams((previous) => {
          const next = new URLSearchParams(previous);
          next.set("page", String(currentPage - 1));
          return next;
        });
      } else {
        refresh();
      }
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = (product) => {
    // The seller-specific edit modal will be connected in the next step.
    setEditing(product);
  };

  return (
    <div className="space-y-4">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">My Products</h1>

          <p className="mt-0.5 text-sm text-slate-500">
            Manage your products, update stock, and keep your listings up to
            date.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 self-start rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      {/* Category loading/error */}
      {categoryOptionsError && (
        <FeatureError
          title="Category options unavailable"
          message={categoryOptionsError}
          onRetry={() => dispatch(fetchCategoryOptions())}
          compact
        />
      )}

      {categoryOptionsLoading && categoryOptions.length === 0 && (
        <p className="text-xs text-slate-400">Loading categories...</p>
      )}

      {/* Seller product table */}
      <ProductsTable
        products={sellerProducts}
        loading={sellerProductsLoading}
        error={sellerProductsError}
        onRetry={refresh}
        pagination={sellerPagination}
        categoryOptions={tableCategoryOptions}
        initialFilters={initialFilters}
        onFilterChange={handleFilterChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AddProductModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onProductAdded={() => refresh()}
        createProductAction={createSellerProduct}
      />

      <EditProduct
        open={!!editing}
        product={editing}
        onClose={() => setEditing(null)}
        onProductUpdated={() => refresh()}
        updateProductAction={updateSellerProduct}
      />

      <SellerProductDeleteModal
        isOpen={!!deletingProduct}
        product={deletingProduct}
        isDeleting={isDeleting}
        onClose={() => setDeletingProduct(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default SellerProducts;
