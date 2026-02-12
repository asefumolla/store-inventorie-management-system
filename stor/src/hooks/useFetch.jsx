import { useState, useEffect, useCallback } from 'react';
import { dummyDataService } from '../data/dummyData';
import toast from 'react-hot-toast';

const useFetch = (resourceType, options = {}, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refetchCount, setRefetchCount] = useState(0);

  const fetchData = useCallback(async () => {
    if (!resourceType) return;

    try {
      setLoading(true);
      setError(null);

      let result = null;

      // Handle different resource types
      switch (resourceType) {
        case 'products':
          result = dummyDataService.getProducts();
          break;
        case 'categories':
          result = dummyDataService.getCategories();
          break;
        case 'suppliers':
          result = dummyDataService.getSuppliers();
          break;
        case 'warehouses':
          result = dummyDataService.getWarehouses();
          break;
        case 'purchases':
          result = dummyDataService.getPurchases();
          break;
        case 'distributions':
          result = dummyDataService.getDistributions();
          break;
        case 'stores':
          result = dummyDataService.getStores();
          break;
        case 'storeInventory':
          result = dummyDataService.getStoreInventory();
          break;
        case 'sales':
          result = dummyDataService.getSales();
          break;
        case 'agents':
          result = dummyDataService.getAgents();
          break;
        case 'customers':
          result = dummyDataService.getCustomers();
          break;
        case 'requests':
          result = dummyDataService.getRequests();
          break;
        default:
          if (options.customData) {
            result = options.customData;
          } else {
            throw new Error(`Unknown resource type: ${resourceType}`);
          }
      }

      // Apply filtering if specified
      if (options.filter && Array.isArray(result)) {
        const filterKeys = Object.keys(options.filter);
        result = result.filter(item => {
          return filterKeys.every(key => 
            item[key] === options.filter[key]
          );
        });
      }

      // Apply search if specified
      if (options.search && options.searchTerm && Array.isArray(result)) {
        const searchTerm = options.searchTerm.toLowerCase();
        result = result.filter(item => {
          if (typeof options.search === 'function') {
            return options.search(item, searchTerm);
          }
          return Object.values(item).some(value => 
            String(value).toLowerCase().includes(searchTerm)
          );
        });
      }

      setData(result);
      return { data: result, success: true };
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch data';
      setError(errorMessage);
      
      if (!options.silent) {
        toast.error(errorMessage);
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [resourceType, JSON.stringify(options), ...dependencies]);

  const refetch = () => {
    setRefetchCount(prev => prev + 1);
  };

  useEffect(() => {
    if (resourceType && !options.manual) {
      fetchData();
    }
  }, [resourceType, refetchCount, fetchData, options.manual]);

  return {
    data,
    loading,
    error,
    refetch,
    setData,
  };
};

// Specialized hooks for dummy data
export const useDummyAPI = (apiFunction, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (params) => {
    try {
      setLoading(true);
      setError(null);
      
      // Execute the dummy API function
      const response = await apiFunction(params);
      
      if (response) {
        setData(response);
        if (options.onSuccess) {
          options.onSuccess(response);
        }
      }
      
      return response;
    } catch (err) {
      setError(err.message);
      
      if (options.onError) {
        options.onError(err);
      } else if (!options.silent) {
        toast.error(err.message || 'An error occurred');
      }
      
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction, options]);

  return {
    data,
    loading,
    error,
    execute,
    setData,
  };
};

// Hook for paginated data
export const usePaginatedFetch = (resourceType, initialPage = 1, pageSize = 10) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const fetchPage = useCallback(async (pageNumber = page) => {
    try {
      setLoading(true);
      setError(null);
      
      let result = null;
      
      switch (resourceType) {
        case 'products':
          result = dummyDataService.getProducts();
          break;
        case 'categories':
          result = dummyDataService.getCategories();
          break;
        case 'suppliers':
          result = dummyDataService.getSuppliers();
          break;
        case 'warehouses':
          result = dummyDataService.getWarehouses();
          break;
        case 'customers':
          result = dummyDataService.getCustomers();
          break;
        default:
          throw new Error(`Unknown resource type: ${resourceType}`);
      }
      
      const total = result.length;
      const start = (pageNumber - 1) * pageSize;
      const end = start + pageSize;
      const paginatedData = result.slice(start, end);
      
      setData(paginatedData);
      setTotalPages(Math.ceil(total / pageSize));
      setTotalItems(total);
      
      return { data: paginatedData, total, page: pageNumber };
    } catch (err) {
      setError(err.message);
      toast.error(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [resourceType, page, pageSize]);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setPage(pageNumber);
      fetchPage(pageNumber);
    }
  };

  const nextPage = () => {
    if (page < totalPages) {
      goToPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      goToPage(page - 1);
    }
  };

  useEffect(() => {
    fetchPage();
  }, []);

  return {
    data,
    loading,
    error,
    page,
    totalPages,
    totalItems,
    goToPage,
    nextPage,
    prevPage,
    refresh: fetchPage,
  };
};

export default useFetch;