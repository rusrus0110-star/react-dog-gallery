import { useState, useEffect } from "react";
import { fetchOneDog, fetchMultipleDogs } from "../services/dogService";

export const useDogs = () => {
  const [dogs, setDogs] = useState([]);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 🔹 first loading
  useEffect(() => {
    const loadInitial = async () => {
      try {
        setIsInitialLoading(true);
        const images = await fetchMultipleDogs(3);
        setDogs(images);
      } catch (error) {
        console.error(error);
      } finally {
        setIsInitialLoading(false);
      }
    };

    loadInitial();
  }, []);

  const addDog = async () => {
    try {
      setIsAdding(true);
      const newDog = await fetchOneDog();
      setDogs((prev) => [...prev, newDog]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAdding(false);
    }
  };

  const refreshDogs = async () => {
    try {
      setIsRefreshing(true);
      const images = await fetchMultipleDogs(dogs.length || 3);
      setDogs(images);
    } catch (error) {
      console.error(error);
    } finally {
      setIsRefreshing(false);
    }
  };

  const clearDogs = () => {
    setDogs([]);
  };

  return {
    dogs,
    isInitialLoading,
    isAdding,
    isRefreshing,
    addDog,
    refreshDogs,
    clearDogs,
  };
};
