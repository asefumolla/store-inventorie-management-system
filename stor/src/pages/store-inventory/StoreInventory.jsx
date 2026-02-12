import React, { useState, useEffect } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Store, 
  MapPin, 
  ChevronLeft, 
  ChevronRight,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  RefreshCw,
  X,
  Eye,
  Edit2,
  BarChart3,
  Layers,
  DollarSign,
  Clock,
  Plus,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const StoreInventory = () => {
  const [stores, setStores] = useState([]);
  const [selectedStore, setSelectedStore] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const itemsPerPage = 15;

  useEffect(() => {
    fetchStores();
  }, []);

  useEffect(() => {
    if (selectedStore) {
      fetchStoreInventory(selectedStore.id);
    }
  }, [selectedStore]);

  const fetchStores = async () => {
    try {
      const data = dummyDataService.getStores();
      setStores(data.filter(s => s.status === 'active'));
      if (data.length > 0) {
        setSelectedStore(data[0]);
      }
    } catch (error) {
      console.error('Error fetching stores:', error);
      toast.error('Failed to load stores');
    }
  };

  const fetchStoreInventory = async (storeId) => {
    setLoading(true);
    try {
      // Simulate fetching store inventory
      // In a real app, this would come from the dummyDataService
      const mockInventory = generateMockInventory(storeId);
      setInventory(mockInventory);
    } catch (error) {
      console.error('Error fetching inventory:', error);
      toast.error('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const generateMockInventory = (storeId) => {
    // Generate mock inventory data for demonstration
    const products = [
      { id: 'PRD-001', name: 'Cotton T-Shirt', category: 'Apparel', sku: 'TS-001', price: 25.99, cost: 12.50 },
      { id: 'PRD-002', name: 'Denim Jeans', category: 'Apparel', sku: 'DJ-002', price: 59.99, cost: 28.00 },
      { id: 'PRD-003', name: 'Leather Wallet', category: 'Accessories', sku: 'LW-003', price: 35.50, cost: 15.75 },
      { id: 'PRD-004', name: 'Running Shoes', category: 'Footwear', sku: 'RS-004', price: 89.99, cost: 42.00 },
      { id: 'PRD-005', name: 'Baseball Cap', category: 'Accessories', sku: 'BC-005', price: 19.99, cost: 8.50 },
      { id: 'PRD-006', name: 'Hoodie', category: 'Apparel', sku: 'HD-006', price: 45.99, cost: 22.00 },
      { id: 'PRD-007', name: 'Sunglasses', category: 'Accessories', sku: 'SG-007', price: 79.99, cost: 35.00 },
      { id: 'PRD-008', name: 'Backpack', category: 'Bags', sku: 'BP-008', price: 49.99, cost: 24.50 },
      { id: 'PRD-009', name: 'Watch', category: 'Accessories', sku: 'WT-009', price: 129.99, cost: 65.00 },
      { id: 'PRD-010', name: 'Sneakers', category: 'Footwear', sku: 'SN-010', price: 75.99, cost: 38.00 },
      { id: 'PRD-011', name: 'Dress Shirt', category: 'Apparel', sku: 'DS-011', price: 39.99, cost: 18.00 },
      { id: 'PRD-012', name: 'Belt', category: 'Accessories', sku: 'BT-012', price: 29.99, cost: 12.00 },
      { id: 'PRD-013', name: 'Winter Jacket', category: 'Apparel', sku: 'WJ-013', price: 149.99, cost: 70.00 },
      { id: 'PRD-014', name: 'Sandals', category: 'Footwear', sku: 'SD-014', price: 34.99, cost: 16.00 },
      { id: 'PRD-015', name: 'Scarf', category: 'Accessories', sku: 'SF-015', price: 15.99, cost: 7.00 },
    ];

    return products.map((product, index) => {
      const quantity = Math.floor(Math.random() * 150) + 10;
      const reorderLevel = 25;
      const maxStock = 200;
      const reorderQuantity = 50;
      
      return {
        ...product,
        storeId,
        quantity,
        reservedQuantity: Math.floor(quantity * 0.1),
        availableQuantity: Math.floor(quantity * 0.9),
        reorderLevel,
        maxStock,
        reorderQuantity,
        lastRestocked: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        status: quantity <= reorderLevel ? 'low_stock' : quantity === 0 ? 'out_of_stock' : 'in_stock',
        stockValue: quantity * product.cost,
        potentialRevenue: quantity * product.price,
      };
    });
  };

  const handleStoreChange = (store) => {
    setSelectedStore(store);
    setCurrentPage(1);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleTransfer = (product) => {
    setSelectedProduct(product);
    setIsTransferModalOpen(true);
  };

  const handleRestock = (product) => {
    toast.success(`Restock initiated for ${product.name}`);
  };

  const handleViewDetails = (product) => {
    toast.success(`Viewing details for ${product.name}`);
  };

  const getStockStatusBadge = (status) => {
    switch(status) {
      case 'in_stock':
        return <span className="px-2 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 rounded-full ring-1 ring-emerald-600/20">In Stock</span>;
      case 'low_stock':
        return <span className="px-2 py-1 text-xs font-medium bg-amber-50 text-amber-700 rounded-full ring-1 ring-amber-600/20">Low Stock</span>;
      case 'out_of_stock':
        return <span className="px-2 py-1 text-xs font-medium bg-rose-50 text-rose-700 rounded-full ring-1 ring-rose-600/20">Out of Stock</span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium bg-slate-50 text-slate-700 rounded-full ring-1 ring-slate-600/20">Unknown</span>;
    }
  };

  const getTrendIcon = (current, previous) => {
    if (current > previous) {
      return <TrendingUp className="h-4 w-4 text-emerald-500" />;
    } else if (current < previous) {
      return <TrendingDown className="h-4 w-4 text-rose-500" />;
    } else {
      return <Minus className="h-4 w-4 text-slate-500" />;
    }
  };

  // Filter inventory
  const filteredInventory = inventory.filter(item => {
    const matchesSearch = !searchTerm || 
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesStock = stockFilter === 'all' || item.status === stockFilter;
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  // Calculate stats
  const stats = {
    totalProducts: inventory.length,
    totalValue: inventory.reduce((sum, item) => sum + (item.stockValue || 0), 0),
    potentialRevenue: inventory.reduce((sum, item) => sum + (item.potentialRevenue || 0), 0),
    lowStockCount: inventory.filter(item => item.status === 'low_stock').length,
    outOfStockCount: inventory.filter(item => item.status === 'out_of_stock').length,
    totalQuantity: inventory.reduce((sum, item) => sum + (item.quantity || 0), 0),
  };

  // Get unique categories for filter
  const categories = ['all', ...new Set(inventory.map(item => item.category))];

  // Pagination
  const totalPages = Math.ceil(filteredInventory.length / itemsPerPage);
  const paginatedInventory = filteredInventory.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (!selectedStore) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] p-6 flex items-center justify-center">
        <div className="text-center">
          <Store className="h-16 w-16 text-[#1E3A5F] mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold text-[#1E3A5F] mb-2">No Stores Found</h2>
          <p className="text-[#5A6872] mb-6">Please add a store first to view inventory</p>
          <button
            onClick={() => window.location.href = '/stores'}
            className="px-6 py-3 bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white rounded-lg hover:from-[#152B45] hover:to-[#0E1F33] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20"
          >
            Go to Stores
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#1E3A5F]">Store Inventory</h1>
            <p className="text-[#5A6872]">Manage stock levels across all store locations</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => toast.success('Exporting inventory report...')}
              className="flex items-center px-4 py-2.5 bg-white border border-[#E2E8F0] text-[#1E3A5F] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </button>
            <button
              onClick={() => toast.success('Syncing inventory across stores...')}
              className="flex items-center px-4 py-2.5 bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white rounded-lg hover:from-[#152B45] hover:to-[#0E1F33] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Sync Inventory
            </button>
          </div>
        </div>

        {/* Store Selector */}
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
          <div className="flex items-center space-x-2 mb-4">
            <Store className="h-5 w-5 text-[#1E3A5F]" />
            <h2 className="text-lg font-semibold text-[#1E3A5F]">Select Store Location</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {stores.map((store) => (
              <button
                key={store.id}
                onClick={() => handleStoreChange(store)}
                className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                  selectedStore?.id === store.id
                    ? 'bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white shadow-lg shadow-[#1E3A5F]/20'
                    : 'bg-white border-[#E2E8F0] hover:border-[#1E3A5F] text-[#1E3A5F]'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selectedStore?.id === store.id
                      ? 'bg-white/20'
                      : 'bg-[#1E3A5F]/10'
                  }`}>
                    <Store className={`h-5 w-5 ${
                      selectedStore?.id === store.id ? 'text-white' : 'text-[#1E3A5F]'
                    }`} />
                  </div>
                  <div className="ml-3">
                    <p className={`font-semibold ${
                      selectedStore?.id === store.id ? 'text-white' : 'text-[#1E3A5F]'
                    }`}>
                      {store.name}
                    </p>
                    <div className="flex items-center mt-1">
                      <MapPin className={`h-3 w-3 mr-1 ${
                        selectedStore?.id === store.id ? 'text-white/80' : 'text-[#5A6872]'
                      }`} />
                      <p className={`text-xs ${
                        selectedStore?.id === store.id ? 'text-white/80' : 'text-[#5A6872]'
                      }`}>
                        {store.location || 'No location'}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Store Info Banner */}
        {selectedStore && (
          <div className="bg-gradient-to-r from-[#1E3A5F] to-[#152B45] rounded-xl shadow-lg p-6 text-white">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <p className="text-sm text-white/80">Store Name</p>
                <p className="text-lg font-semibold">{selectedStore.name}</p>
                <p className="text-sm text-white/80 mt-1">{selectedStore.code}</p>
              </div>
              <div>
                <p className="text-sm text-white/80">Location</p>
                <p className="text-lg font-semibold">{selectedStore.location || 'N/A'}</p>
                <p className="text-sm text-white/80 mt-1">{selectedStore.address?.split(',')[0] || ''}</p>
              </div>
              <div>
                <p className="text-sm text-white/80">Store Manager</p>
                <p className="text-lg font-semibold">{selectedStore.manager || 'Not assigned'}</p>
                <p className="text-sm text-white/80 mt-1">{selectedStore.managerPhone || ''}</p>
              </div>
              <div>
                <p className="text-sm text-white/80">Inventory Summary</p>
                <p className="text-lg font-semibold">{stats.totalProducts} Products</p>
                <p className="text-sm text-white/80 mt-1">{stats.totalQuantity} Units</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5A6872]">Total Products</p>
                <p className="text-2xl font-bold text-[#1E3A5F] mt-1">{stats.totalProducts}</p>
                <p className="text-xs text-[#5A6872] mt-1">{stats.totalQuantity} units in stock</p>
              </div>
              <div className="w-12 h-12 bg-[#1E3A5F]/10 rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-[#1E3A5F]" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5A6872]">Stock Value</p>
                <p className="text-2xl font-bold text-[#1E3A5F] mt-1">
                  ${stats.totalValue.toFixed(2)}
                </p>
                <p className="text-xs text-emerald-600 mt-1">Cost basis</p>
              </div>
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5A6872]">Potential Revenue</p>
                <p className="text-2xl font-bold text-[#1E3A5F] mt-1">
                  ${stats.potentialRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-purple-600 mt-1">At current stock</p>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5A6872]">Low Stock</p>
                <p className="text-2xl font-bold text-amber-600 mt-1">{stats.lowStockCount}</p>
                <p className="text-xs text-[#5A6872] mt-1">Need reorder</p>
              </div>
              <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-[#5A6872]">Out of Stock</p>
                <p className="text-2xl font-bold text-rose-600 mt-1">{stats.outOfStockCount}</p>
                <p className="text-xs text-[#5A6872] mt-1">Immediate action</p>
              </div>
              <div className="w-12 h-12 bg-rose-50 rounded-lg flex items-center justify-center">
                <X className="h-6 w-6 text-rose-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative md:col-span-2">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-[#1E3A5F]" />
              </div>
              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none placeholder-[#94A3B8] text-[#1E3A5F]"
                  placeholder="Search by product name, SKU, or category..."
                />
              </form>
            </div>

            {/* Category Filter */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Layers className="h-5 w-5 text-[#1E3A5F]" />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E3A5F] appearance-none"
              >
                <option value="all">All Categories</option>
                {categories.filter(c => c !== 'all').map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Stock Status Filter */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Filter className="h-5 w-5 text-[#1E3A5F]" />
              </div>
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E3A5F] appearance-none"
              >
                <option value="all">All Stock Status</option>
                <option value="in_stock">In Stock</option>
                <option value="low_stock">Low Stock</option>
                <option value="out_of_stock">Out of Stock</option>
              </select>
            </div>

            {/* Clear Filters */}
            <div>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('all');
                  setStockFilter('all');
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2.5 border border-[#E2E8F0] bg-white text-[#1E3A5F] rounded-lg hover:bg-[#F0F4F8] transition-all duration-300 font-medium flex items-center justify-center"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        {loading ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-[#E2E8F0]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A5F] mx-auto"></div>
            <p className="mt-4 text-[#5A6872] font-medium">Loading inventory...</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E2E8F0]">
                <thead className="bg-[#F8FAFC]">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Stock Level
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Value
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Last Restocked
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-[#E2E8F0]">
                  {paginatedInventory.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <Package className="h-12 w-12 text-[#1E3A5F] mb-4 opacity-50" />
                          <p className="text-lg font-medium text-[#1E3A5F]">No inventory items found</p>
                          <p className="text-sm text-[#5A6872] mt-1">Try adjusting your search or filters</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedInventory.map((item, index) => (
                      <tr key={item.id || index} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A5F] to-[#152B45] rounded-lg flex items-center justify-center">
                              <Package className="h-5 w-5 text-white" />
                            </div>
                            <div className="ml-4">
                              <p className="text-sm font-semibold text-[#1E3A5F]">{item.name}</p>
                              <p className="text-xs text-[#5FA3A0]">${item.price.toFixed(2)}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-mono text-[#5A6872]">{item.sku}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1.5 text-xs font-medium bg-[#1E3A5F]/5 text-[#1E3A5F] rounded-full">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1.5">
                            <div className="flex items-center">
                              <span className={`text-sm font-bold ${
                                item.quantity <= item.reorderLevel 
                                  ? 'text-amber-600' 
                                  : item.quantity === 0 
                                    ? 'text-rose-600' 
                                    : 'text-emerald-600'
                              }`}>
                                {item.quantity} units
                              </span>
                              {item.quantity <= item.reorderLevel && item.quantity > 0 && (
                                <span className="ml-2 text-xs text-amber-600">(Reorder)</span>
                              )}
                            </div>
                            <div className="w-32 bg-slate-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  item.quantity <= item.reorderLevel 
                                    ? 'bg-amber-500' 
                                    : item.quantity === 0 
                                      ? 'bg-rose-500' 
                                      : 'bg-emerald-500'
                                }`}
                                style={{ width: `${Math.min((item.quantity / item.maxStock) * 100, 100)}%` }}
                              ></div>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-[#5A6872]">Min: {item.reorderLevel}</span>
                              <span className="text-[#5A6872]">Max: {item.maxStock}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStockStatusBadge(item.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-sm font-semibold text-[#1E3A5F]">
                            ${item.stockValue.toFixed(2)}
                          </p>
                          <p className="text-xs text-[#5A6872]">
                            Revenue: ${item.potentialRevenue.toFixed(2)}
                          </p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-[#1E3A5F] mr-2" />
                            <span className="text-sm text-[#5A6872]">
                              {new Date(item.lastRestocked).toLocaleDateString()}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleViewDetails(item)}
                              className="p-2 text-[#1E3A5F] hover:text-[#152B45] bg-[#1E3A5F]/5 hover:bg-[#1E3A5F]/10 rounded-lg transition-all duration-200"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleTransfer(item)}
                              className="p-2 text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg transition-all duration-200"
                              title="Transfer Stock"
                            >
                              <RefreshCw className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleRestock(item)}
                              className="p-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-all duration-200"
                              title="Restock"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                <div className="text-sm text-[#5A6872]">
                  Showing <span className="font-medium text-[#1E3A5F]">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                  <span className="font-medium text-[#1E3A5F]">
                    {Math.min(currentPage * itemsPerPage, filteredInventory.length)}
                  </span> of{' '}
                  <span className="font-medium text-[#1E3A5F]">{filteredInventory.length}</span> items
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <ChevronLeft className="h-5 w-5 text-[#1E3A5F]" />
                  </button>
                  <div className="flex items-center space-x-1">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                          currentPage === i + 1
                            ? 'bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white shadow-lg shadow-[#1E3A5F]/20'
                            : 'bg-white text-[#1E3A5F] hover:bg-[#F8FAFC] border border-[#E2E8F0]'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <ChevronRight className="h-5 w-5 text-[#1E3A5F]" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default StoreInventory;