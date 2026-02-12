import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Truck, 
  Package, 
  Store, 
  Calendar, 
  Filter, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  Warehouse,
  User,
  Phone,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Distributions = () => {
  const [distributions, setDistributions] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [stores, setStores] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDistribution, setSelectedDistribution] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    warehouseId: '',
    storeId: '',
    distributionDate: new Date().toISOString().split('T')[0],
    expectedDelivery: '',
    shippingMethod: 'standard',
    driverName: '',
    driverPhone: '',
    vehicleNumber: '',
    notes: '',
    items: []
  });

  const itemsPerPage = 10;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const distributionsData = dummyDataService.getDistributions();
      const warehousesData = dummyDataService.getWarehouses();
      const storesData = dummyDataService.getStores();
      const productsData = dummyDataService.getProducts();
      
      setDistributions(distributionsData);
      setWarehouses(warehousesData.filter(w => w.status === 'active'));
      setStores(storesData.filter(s => s.status === 'active'));
      setProducts(productsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      toast.error('Failed to load distributions');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleEdit = (distribution) => {
    setSelectedDistribution(distribution);
    setFormData({
      warehouseId: distribution.warehouseId || '',
      storeId: distribution.storeId || '',
      distributionDate: distribution.distributionDate || new Date().toISOString().split('T')[0],
      expectedDelivery: distribution.expectedDelivery || '',
      shippingMethod: distribution.shippingMethod || 'standard',
      driverName: distribution.driverName || '',
      driverPhone: distribution.driverPhone || '',
      vehicleNumber: distribution.vehicleNumber || '',
      notes: distribution.notes || '',
      items: distribution.items || []
    });
    setIsModalOpen(true);
  };

  const handleDelete = (distribution) => {
    if (window.confirm(`Delete distribution order "${distribution.doNumber}"? This action cannot be undone.`)) {
      try {
        dummyDataService.deleteDistribution(distribution.id);
        toast.success('Distribution deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete distribution');
      }
    }
  };

  const handleView = (distribution) => {
    toast.success(`Viewing distribution: ${distribution.doNumber}`);
  };

  const handleCreate = () => {
    setSelectedDistribution(null);
    setFormData({
      warehouseId: '',
      storeId: '',
      distributionDate: new Date().toISOString().split('T')[0],
      expectedDelivery: '',
      shippingMethod: 'standard',
      driverName: '',
      driverPhone: '',
      vehicleNumber: '',
      notes: '',
      items: []
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const warehouse = warehouses.find(w => w.id === formData.warehouseId);
      const store = stores.find(s => s.id === formData.storeId);
      
      const distributionData = {
        ...formData,
        warehouseName: warehouse?.name,
        storeName: store?.name,
        items: formData.items.map(item => {
          const product = products.find(p => p.id === item.productId);
          return {
            ...item,
            productName: product?.name,
            total: (parseInt(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)
          };
        })
      };

      if (selectedDistribution) {
        dummyDataService.updateDistribution(selectedDistribution.id, distributionData);
        toast.success('Distribution updated successfully');
      } else {
        dummyDataService.createDistribution(distributionData);
        toast.success('Distribution created successfully');
      }
      
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving distribution:', error);
      toast.error('Failed to save distribution');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddItem = () => {
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, { productId: '', quantity: 1, unitPrice: 0, batchNumber: '' }]
    }));
  };

  const handleRemoveItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleItemChange = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  // Filter distributions
  const filteredDistributions = distributions.filter(dist => {
    const matchesSearch = !searchTerm || 
      dist.doNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dist.warehouseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dist.storeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dist.driverName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || dist.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredDistributions.length / itemsPerPage);
  const paginatedDistributions = filteredDistributions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    total: distributions.length,
    pending: distributions.filter(d => d.status === 'pending').length,
    shipped: distributions.filter(d => d.status === 'shipped').length,
    delivered: distributions.filter(d => d.status === 'delivered').length,
  };

  const statusColors = {
    pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20',
    processing: 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/20',
    shipped: 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20',
    delivered: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    completed: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    cancelled: 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20',
  };

  return (
    <div className="space-y-6 bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-2xl min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] bg-clip-text">
          <h1 className="text-2xl font-bold text-transparent">Distributions</h1>
          <p className="text-[#4A5C6C]">Manage product distribution to stores</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCreate}
            className="flex items-center px-4 py-2 bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] text-white rounded-lg hover:from-[#1E2A36] hover:to-[#141D26] transition-all duration-300 shadow-lg shadow-[#2D3E50]/20"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Distribution
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-[#2D3E50] transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Total Distributions</p>
              <p className="text-2xl font-bold text-[#1E293B]">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-[#2D3E50]/10 rounded-lg flex items-center justify-center">
              <Truck className="h-6 w-6 text-[#2D3E50]" />
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-amber-500 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Pending</p>
              <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
            </div>
            <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-purple-500 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Shipped</p>
              <p className="text-2xl font-bold text-purple-600">{stats.shipped}</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Truck className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 border-l-4 border-emerald-500 transform hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#64748B]">Delivered</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.delivered}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Store className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-5 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative md:col-span-2">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-[#6B7F8C]" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none placeholder-[#94A3B8] text-[#1E293B]"
              placeholder="Search by DO number, warehouse, store, or driver..."
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-[#6B7F8C]" />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none text-[#1E293B] appearance-none"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2.5 border border-[#E2E8F0] bg-white text-[#475569] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300 font-medium"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Distributions Table */}
      {loading ? (
        <div className="text-center py-12 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2D3E50] mx-auto"></div>
          <p className="mt-4 text-[#64748B] font-medium">Loading distributions...</p>
        </div>
      ) : (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden border border-white/20">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E2E8F0]">
              <thead className="bg-gradient-to-r from-[#F8FAFC] to-[#F1F5F9]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Distribution Order
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    From → To
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Driver
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-[#475569] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E2E8F0]">
                {paginatedDistributions.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-[#64748B]">
                      <Truck className="h-12 w-12 mx-auto text-[#94A3B8] mb-3" />
                      <p className="font-medium">No distributions found</p>
                    </td>
                  </tr>
                ) : (
                  paginatedDistributions.map((dist) => (
                    <tr key={dist.id} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <p className="text-sm font-semibold text-[#2D3E50]">{dist.doNumber}</p>
                        <p className="text-xs text-[#64748B]">ID: {dist.id}</p>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className="text-sm font-medium text-[#1E293B]">{dist.warehouseName}</span>
                          <span className="mx-2 text-[#94A3B8]">→</span>
                          <span className="text-sm font-medium text-[#1E293B]">{dist.storeName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Package className="h-4 w-4 text-[#64748B] mr-2" />
                          <span className="text-sm font-medium text-[#1E293B]">
                            {dist.items?.length || 0} items
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 text-[#64748B] mr-2" />
                          <span className="text-sm text-[#475569]">
                            {new Date(dist.distributionDate).toLocaleDateString()}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <p className="text-sm font-medium text-[#1E293B]">
                            {dist.driverName || 'Not assigned'}
                          </p>
                          {dist.vehicleNumber && (
                            <p className="text-xs text-[#64748B]">{dist.vehicleNumber}</p>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1.5 text-xs font-medium rounded-full ${
                          statusColors[dist.status] || 'bg-slate-50 text-slate-700 ring-1 ring-slate-600/20'
                        }`}>
                          {dist.status?.charAt(0).toUpperCase() + dist.status?.slice(1) || 'Unknown'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={() => handleView(dist)}
                          className="text-[#2D3E50] hover:text-[#1E2A36] bg-[#2D3E50]/5 hover:bg-[#2D3E50]/10 p-2 rounded-lg transition-all duration-200 mr-2"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(dist)}
                          className="text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 p-2 rounded-lg transition-all duration-200 mr-2"
                          title="Edit"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(dist)}
                          className="text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 p-2 rounded-lg transition-all duration-200"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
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
              <div className="text-sm text-[#64748B]">
                Showing <span className="font-medium text-[#1E293B]">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                <span className="font-medium text-[#1E293B]">
                  {Math.min(currentPage * itemsPerPage, filteredDistributions.length)}
                </span> of{' '}
                <span className="font-medium text-[#1E293B]">{filteredDistributions.length}</span> distributions
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronLeft className="h-5 w-5 text-[#475569]" />
                </button>
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                      currentPage === i + 1
                        ? 'bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] text-white shadow-lg shadow-[#2D3E50]/20'
                        : 'bg-white text-[#475569] hover:bg-[#F8FAFC] border border-[#E2E8F0]'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <ChevronRight className="h-5 w-5 text-[#475569]" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Distribution Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-[#2D3E50] bg-opacity-30 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto animate-slideIn">
              <h2 className="text-xl font-bold bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] bg-clip-text text-transparent mb-6">
                {selectedDistribution ? 'Edit Distribution Order' : 'Create New Distribution Order'}
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      From Warehouse *
                    </label>
                    <select
                      name="warehouseId"
                      value={formData.warehouseId}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                    >
                      <option value="">Select Warehouse</option>
                      {warehouses.map(warehouse => (
                        <option key={warehouse.id} value={warehouse.id}>
                          {warehouse.name} ({warehouse.code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      To Store *
                    </label>
                    <select
                      name="storeId"
                      value={formData.storeId}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                    >
                      <option value="">Select Store</option>
                      {stores.map(store => (
                        <option key={store.id} value={store.id}>
                          {store.name} - {store.location}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Distribution Date *
                    </label>
                    <input
                      type="date"
                      name="distributionDate"
                      value={formData.distributionDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Expected Delivery
                    </label>
                    <input
                      type="date"
                      name="expectedDelivery"
                      value={formData.expectedDelivery}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                    />
                  </div>
                </div>

                {/* Items */}
                <div className="border border-[#E2E8F0] rounded-xl p-5 bg-gradient-to-br from-[#F8FAFC] to-white">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-[#1E293B]">Distribution Items</h3>
                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="flex items-center px-4 py-2 bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] text-white rounded-lg hover:from-[#1E2A36] hover:to-[#141D26] transition-all duration-300 shadow-md shadow-[#2D3E50]/20 text-sm font-medium"
                    >
                      <Plus className="h-4 w-4 mr-1.5" />
                      Add Item
                    </button>
                  </div>

                  {formData.items.length === 0 ? (
                    <div className="text-center py-12 text-[#64748B]">
                      <Package className="h-16 w-16 mx-auto text-[#94A3B8] mb-3" />
                      <p className="font-medium text-lg">No items added</p>
                      <p className="text-sm mt-1">Click "Add Item" to start building your distribution</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {formData.items.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-4 p-5 bg-white rounded-xl shadow-sm border border-[#E2E8F0] hover:shadow-md transition-shadow duration-200">
                          <div className="col-span-4">
                            <select
                              value={item.productId}
                              onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                              className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                              required
                            >
                              <option value="">Select Product</option>
                              {products.map(product => (
                                <option key={product.id} value={product.id}>
                                  {product.name} - ${product.price}
                                </option>
                              ))}
                            </select>
                          </div>
                          
                          <div className="col-span-2">
                            <input
                              type="number"
                              placeholder="Qty"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                              className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                              required
                            />
                          </div>
                          
                          <div className="col-span-2">
                            <input
                              type="number"
                              placeholder="Unit Price"
                              min="0"
                              step="0.01"
                              value={item.unitPrice}
                              onChange={(e) => handleItemChange(index, 'unitPrice', e.target.value)}
                              className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                            />
                          </div>
                          
                          <div className="col-span-3">
                            <input
                              type="text"
                              placeholder="Batch Number"
                              value={item.batchNumber || ''}
                              onChange={(e) => handleItemChange(index, 'batchNumber', e.target.value)}
                              className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                            />
                          </div>
                          
                          <div className="col-span-1 flex items-center justify-end">
                            <button
                              type="button"
                              onClick={() => handleRemoveItem(index)}
                              className="text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 p-2.5 rounded-lg transition-all duration-200"
                              title="Remove Item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Shipping Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Shipping Method
                    </label>
                    <select
                      name="shippingMethod"
                      value={formData.shippingMethod}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B]"
                    >
                      <option value="standard">Standard Delivery</option>
                      <option value="express">Express Delivery</option>
                      <option value="courier">Courier Service</option>
                      <option value="pickup">Store Pickup</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Driver Name
                    </label>
                    <input
                      type="text"
                      name="driverName"
                      value={formData.driverName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                      placeholder="Enter driver name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Driver Phone
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-4 w-4 text-[#94A3B8]" />
                      </div>
                      <input
                        type="tel"
                        name="driverPhone"
                        value={formData.driverPhone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#475569] mb-2">
                      Vehicle Number
                    </label>
                    <input
                      type="text"
                      name="vehicleNumber"
                      value={formData.vehicleNumber}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8]"
                      placeholder="Enter vehicle number"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold text-[#475569] mb-2">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#2D3E50] focus:border-transparent outline-none bg-white text-[#1E293B] placeholder-[#94A3B8] resize-none"
                    placeholder="Additional notes, special instructions, or delivery requirements..."
                  />
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-3 pt-6 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 border border-[#E2E8F0] bg-white text-[#475569] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={formData.items.length === 0 || !formData.warehouseId || !formData.storeId}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#2D3E50] to-[#1E2A36] text-white rounded-lg hover:from-[#1E2A36] hover:to-[#141D26] transition-all duration-300 shadow-lg shadow-[#2D3E50]/20 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                  >
                    {selectedDistribution ? 'Update Distribution' : 'Create Distribution'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Distributions;