import { useSearchParams } from "react-router-dom";
import { STOCK_STATUS_PARAM } from "../../admin/products/ProductConstatnts";
import { fetchSellerProducts } from "../../../store/action";
import { useDispatch } from "react-redux";
import { useCallback, useEffect } from "react";

export const buildSellerProductQuery = (searchParams) => {
  const requestedPage = Number(searchParams.get("page") ?? "0");

  const pageNumber =
    Number.isSafeInteger(requestedPage) && requestedPage >= 0
      ? requestedPage
      : 0;

  const params = new URLSearchParams();

  params.set("pageNumber", String(pageNumber));
  params.set("pageSize", searchParams.get("pageSize") || "10");

  const keyword = searchParams.get("keyword");
  const category = searchParams.get("category");

  // convert the UI label into the backend stock status enum
  const stockStatus = STOCK_STATUS_PARAM[searchParams.get("status")];

  if (keyword) {
    params.set("keyword", keyword);
  }

  if (category) {
    params.set("category", category);
  }

  if (stockStatus) {
    params.set("stockStatus", stockStatus);
  }

  // Optional sorting parameters
  const sortBy = searchParams.get("sortBy");
  const sortOrder = searchParams.get("sortOrder");

  if (sortBy) {
    params.set("sortBy", sortBy);
  }

  if (sortOrder) {
    params.set("sortOrder", sortOrder);
  }
  
  return params.toString();

};

const useSellerProducts=()=>{
    const dispatch = useDispatch();
  const [searchParams] = useSearchParams();

  const queryString = buildSellerProductQuery(searchParams);


  // Fetch whenever the URL query changes.
  useEffect(() => {
    dispatch(fetchSellerProducts(queryString));
  }, [dispatch, queryString]);

    // Re-fetch the current page after adding, editing, or deleting.
  const refresh = useCallback(
    () => dispatch(fetchSellerProducts(queryString)),
    [dispatch, queryString],
  );

    return { refresh };
};

export default useSellerProducts;
