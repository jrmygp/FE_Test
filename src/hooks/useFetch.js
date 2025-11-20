/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-useless-catch */
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export const useFetch = (service, name, dependencies = [], params = {}) => {
  const fetchData = async () => {
    try {
      if (!service) {
        return null; // No request should be made when there is no url
      }
      const response = await service(params);
      return response;
    } catch (error) {
      throw error;
    }
  };

  // Define the query key for caching purposes
  const queryKey = ["data", name, params];

  // Use the useQuery hook to manage fetching and caching
  const { isLoading, isFetching, isError, isSuccess, data, refetch } = useQuery({ queryKey, queryFn: fetchData });

  // Trigger the refetch when dependencies change
  useEffect(() => {
    refetch();
  }, dependencies);

  // Return loading and fetched data information
  return { isLoading, isFetching, isError, isSuccess, data, refetch };
};
