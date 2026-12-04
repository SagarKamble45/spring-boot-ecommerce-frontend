
import { useCallback, useEffect } from "react";
import { useDispatch } from "react-redux";

import { fetchSellerDashboard } from "../../../store/action";

const useSellerDashboard = () => {
  const dispatch = useDispatch();

  // Fetch dashboard information when the dashboard loads.
  useEffect(() => {
    dispatch(fetchSellerDashboard());
  }, [dispatch]);

  // Allow the dashboard to refresh its statistics.
  const refresh = useCallback(() => {
    return dispatch(fetchSellerDashboard());
  }, [dispatch]);

  return { refresh };
};

export default useSellerDashboard;
