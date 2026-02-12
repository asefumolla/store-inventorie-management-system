import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Warehouse, 
  MapPin, 
  Package, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  RefreshCw,
  Phone,
  Mail,
  Building2,
  Scale,
  Layers,
  CheckCircle,
  Clock,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Filter,
  Download
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Warehouses = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'main',
    location: '',
    address: '',
    city: '',
    state: '',
    country: 'US',
    postalCode: '',
    phone: '',
    email: '',
    managerId: '',
    capacity: '',
    area: '',
    currentStock: 0,
    status: 'active',
    operatingHours: '24/7',
    notes: '',
  });

  const itemsPerPage = 10;

  useEffect(() => {
    fetchWarehouses();
  }, [searchTerm, statusFilter, typeFilter]);

  const fetchWarehouses = async () => {
    try {
      setLoading(true);
      let data = dummyDataService.getWarehouses();
      
      // Apply search filter
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        data = data.filter(wh => 
          wh.name?.toLowerCase().includes(term) ||
          wh.code?.toLowerCase().includes(term) ||
          wh.location?.toLowerCase().includes(term) ||
          wh.city?.toLowerCase().includes(term) ||
          wh.address?.toLowerCase().includes(term)
        );
      }
      
      // Apply status filter
      if (statusFilter !== 'all') {
        data = data.filter(wh => wh.status === statusFilter);
      }
      
      // Apply type filter
      if (typeFilter !== 'all') {
        data = data.filter(wh => wh.type === typeFilter);
      }
      
      setWarehouses(data);
    } catch (error) {
      toast.error('Failed to load warehouses');
      setWarehouses([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setFormData({
      name: warehouse.name || '',
      code: warehouse.code || '',
      type: warehouse.type || 'main',
      location: warehouse.location || '',
      address: warehouse.address || '',
      city: warehouse.city || '',
      state: warehouse.state || '',
      country: warehouse.country || 'US',
      postalCode: warehouse.postalCode || '',
      phone: warehouse.phone || '',
      email: warehouse.email || '',
      managerId: warehouse.managerId || '',
      capacity: warehouse.capacity || '',
      area: warehouse.area || '',
      currentStock: warehouse.currentStock || 0,
      status: warehouse.status || 'active',
      operatingHours: warehouse.operatingHours || '24/7',
      notes: warehouse.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (warehouse) => {
    if (window.confirm(`Delete warehouse "${warehouse.name}"? This action cannot be undone.`)) {
      try {
        dummyDataService.deleteWarehouse(warehouse.id);
        toast.success('Warehouse deleted successfully');
        fetchWarehouses();
      } catch (error) {
        toast.error('Failed to delete warehouse');
      }
    }
  };

  const handleView = (warehouse) => {
    toast.success(`Viewing warehouse: ${warehouse.name}`);
  };

  const handleCreate = () => {
    setSelectedWarehouse(null);
    setFormData({
      name: '',
      code: '',
      type: 'main',
      location: '',
      address: '',
      city: '',
      state: '',
      country: 'US',
      postalCode: '',
      phone: '',
      email: '',
      managerId: '',
      capacity: '',
      area: '',
      currentStock: 0,
      status: 'active',
      operatingHours: '24/7',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      if (selectedWarehouse) {
        dummyDataService.updateWarehouse(selectedWarehouse.id, formData);
        toast.success('Warehouse updated successfully');
      } else {
        dummyDataService.createWarehouse(formData);
        toast.success('Warehouse created successfully');
      }
      
      setIsModalOpen(false);
      fetchWarehouses();
    } catch (error) {
      toast.error('Failed to save warehouse');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Pagination
  const totalPages = Math.ceil(warehouses.length / itemsPerPage);
  const paginatedWarehouses = warehouses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Statistics
  const stats = {
    total: warehouses.length,
    active: warehouses.filter(wh => wh.status === 'active').length,
    inactive: warehouses.filter(wh => wh.status === 'inactive').length,
    totalCapacity: warehouses.reduce((sum, wh) => sum + (parseInt(wh.capacity) || 0), 0),
    totalStock: warehouses.reduce((sum, wh) => sum + (parseInt(wh.currentStock) || 0), 0),
    main: warehouses.filter(wh => wh.type === 'main').length,
    regional: warehouses.filter(wh => wh.type === 'regional').length,
    distribution: warehouses.filter(wh => wh.type === 'distribution').length,
  };

  // Utilization rate
  const utilizationRate = stats.totalCapacity 
    ? Math.round((stats.totalStock / stats.totalCapacity) * 100) 
    : 0;

  // Badge styles
  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
      inactive: 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20'
    };
    return styles[status] || styles.inactive;
  };

  const getTypeBadge = (type) => {
    const styles = {
      main: 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20',
      regional: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20',
      distribution: 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20'
    };
    return styles[type] || 'bg-slate-50 text-slate-700 ring-1 ring-slate-600/20';
  };

  const getTypeLabel = (type) => {
    const labels = {
      main: 'Main Warehouse',
      regional: 'Regional Hub',
      distribution: 'Distribution Center'
    };
    return labels[type] || type;
  };

  const getUtilizationColor = (percentage) => {
    if (percentage > 90) return 'bg-rose-500';
    if (percentage > 70) return 'bg-amber-500';
    if (percentage > 30) return 'bg-emerald-500';
    return 'bg-blue-500';
  };

  const warehouseTypes = [
    { value: 'main', label: 'Main Warehouse' },
    { value: 'regional', label: 'Regional Hub' },
    { value: 'distribution', label: 'Distribution Center' }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white rounded-xl shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)] border border-[#E2E8F0]">
              <Warehouse className="h-5 w-5 text-[#0B4F6C]" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#0B4F6C]">Warehouse Management</h1>
              <p className="text-xs text-[#5A6872]">Manage storage facilities and inventory capacity</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={fetchWarehouses}
              disabled={loading}
              className="inline-flex items-center px-3 py-2 text-xs font-medium text-[#5A6872] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] hover:text-[#0B4F6C] transition-all duration-200 shadow-[0_2px_4px_-2px_rgba(0,0,0,0.02)]"
            >
              <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              onClick={handleCreate}
              className="inline-flex items-center px-3 py-2 text-xs font-medium text-white bg-[#0B4F6C] rounded-lg hover:bg-[#1B7A9E] transition-all duration-200 shadow-[0_4px_8px_-2px_rgba(11,79,108,0.12)]"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Warehouse
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_16px_-6px_rgba(11,79,108,0.08)] transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#5A6872]">Total Warehouses</p>
                <p className="text-xl font-bold text-[#0B4F6C] mt-1">{stats.total}</p>
                <div className="flex items-center mt-1.5">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1"></div>
                  <span className="text-xs text-[#5A6872]">{stats.active} active</span>
                </div>
              </div>
              <div className="p-2.5 bg-[#0B4F6C]/10 rounded-xl">
                <Warehouse className="h-5 w-5 text-[#0B4F6C]" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_16px_-6px_rgba(5,150,105,0.08)] transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#5A6872]">Total Capacity</p>
                <p className="text-xl font-bold text-[#0B4F6C] mt-1">{stats.totalCapacity.toLocaleString()}</p>
                <p className="text-xs text-[#5A6872] mt-1.5">units</p>
              </div>
              <div className="p-2.5 bg-emerald-50 rounded-xl">
                <Scale className="h-5 w-5 text-emerald-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_16px_-6px_rgba(37,99,235,0.08)] transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#5A6872]">Current Stock</p>
                <p className="text-xl font-bold text-[#0B4F6C] mt-1">{stats.totalStock.toLocaleString()}</p>
                <div className="flex items-center mt-1.5">
                  <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${getUtilizationColor(utilizationRate)}`}
                      style={{ width: `${utilizationRate}%` }}
                    />
                  </div>
                  <span className="text-xs text-[#5A6872] ml-1.5">{utilizationRate}%</span>
                </div>
              </div>
              <div className="p-2.5 bg-blue-50 rounded-xl">
                <Layers className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_16px_-6px_rgba(124,58,237,0.08)] transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#5A6872]">Facility Types</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-blue-50 text-blue-700 rounded-md">
                    M: {stats.main}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-indigo-50 text-indigo-700 rounded-md">
                    R: {stats.regional}
                  </span>
                  <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-medium bg-purple-50 text-purple-700 rounded-md">
                    D: {stats.distribution}
                  </span>
                </div>
              </div>
              <div className="p-2.5 bg-purple-50 rounded-xl">
                <Building2 className="h-5 w-5 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 mb-6 shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)]">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {/* Search */}
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5A6872]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, code, location, or city..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] text-[#0B4F6C] appearance-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            {/* Type Filter */}
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] text-[#0B4F6C] appearance-none"
              >
                <option value="all">All Types</option>
                {warehouseTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* Clear Filters */}
            <div>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setTypeFilter('all');
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 text-sm font-medium text-[#5A6872] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] hover:text-[#0B4F6C] transition-all duration-200 flex items-center justify-center"
              >
                <Filter className="h-3.5 w-3.5 mr-1.5" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Warehouses Table */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 bg-white rounded-xl border border-[#E2E8F0] shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)]">
            <div className="animate-spin rounded-full h-10 w-10 border-3 border-[#E2E8F0] border-t-[#0B4F6C]"></div>
            <p className="mt-4 text-sm font-medium text-[#5A6872]">Loading warehouse data...</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden shadow-[0_4px_8px_-4px_rgba(0,0,0,0.04)]">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-[#E2E8F0]">
                <thead className="bg-[#F8FAFC]">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Warehouse</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Location</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Capacity</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Contact</th>
                    <th className="px-4 py-3 text-right text-xs font-semibold text-[#5A6872] uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {paginatedWarehouses.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-4 py-12 text-center">
                        <div className="flex flex-col items-center">
                          <div className="p-3 bg-[#0B4F6C]/10 rounded-full mb-3">
                            <Warehouse className="h-6 w-6 text-[#0B4F6C]" />
                          </div>
                          <h3 className="text-sm font-semibold text-[#0B4F6C] mb-1">No warehouses found</h3>
                          <p className="text-xs text-[#5A6872] mb-4">
                            {searchTerm || statusFilter !== 'all' || typeFilter !== 'all' 
                              ? 'Try adjusting your filters' 
                              : 'Get started by adding your first warehouse'}
                          </p>
                          {!searchTerm && statusFilter === 'all' && typeFilter === 'all' && (
                            <button
                              onClick={handleCreate}
                              className="inline-flex items-center px-3 py-2 text-xs font-medium text-white bg-[#0B4F6C] rounded-lg hover:bg-[#1B7A9E] transition-colors shadow-[0_4px_8px_-2px_rgba(11,79,108,0.12)]"
                            >
                              <Plus className="h-3.5 w-3.5 mr-1.5" />
                              Add Your First Warehouse
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedWarehouses.map((warehouse) => {
                      const capacity = parseInt(warehouse.capacity) || 0;
                      const stock = parseInt(warehouse.currentStock) || 0;
                      const utilization = capacity ? Math.round((stock / capacity) * 100) : 0;
                      
                      return (
                        <tr key={warehouse.id} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="p-1.5 bg-white rounded-lg border border-[#E2E8F0] shadow-[0_2px_4px_-2px_rgba(0,0,0,0.02)]">
                                <Warehouse className="h-3.5 w-3.5 text-[#0B4F6C]" />
                              </div>
                              <div className="ml-2.5">
                                <p className="text-sm font-semibold text-[#0B4F6C]">{warehouse.name}</p>
                                <p className="text-xs text-[#5FA3A0] font-mono">{warehouse.code}</p>
                              </div>
                            </div>
                          </td>
                          
                          <td className="px-4 py-3">
                            <div className="flex items-start">
                              <MapPin className="h-3.5 w-3.5 text-[#5A6872] mr-1.5 flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="text-xs font-medium text-[#0B4F6C]">{warehouse.location || 'N/A'}</p>
                                <p className="text-xs text-[#5A6872]">
                                  {[warehouse.city, warehouse.state].filter(Boolean).join(', ') || 'No location'}
                                </p>
                              </div>
                            </div>
                          </td>
                          
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getTypeBadge(warehouse.type)}`}>
                              {warehouse.type === 'main' && <Building2 className="h-3 w-3 mr-1" />}
                              {warehouse.type === 'regional' && <MapPin className="h-3 w-3 mr-1" />}
                              {warehouse.type === 'distribution' && <Package className="h-3 w-3 mr-1" />}
                              {getTypeLabel(warehouse.type)}
                            </span>
                          </td>
                          
                          <td className="px-4 py-3">
                            <div className="space-y-1.5">
                              <div className="flex items-center text-xs">
                                <Package className="h-3.5 w-3.5 text-[#5A6872] mr-1.5" />
                                <span className="font-medium text-[#0B4F6C]">{stock.toLocaleString()}</span>
                                <span className="text-[#5A6872] mx-1">/</span>
                                <span className="text-[#5A6872]">{capacity.toLocaleString()}</span>
                                <span className="text-[#5A6872] ml-1">units</span>
                              </div>
                              {capacity > 0 && (
                                <div className="flex items-center gap-1.5">
                                  <div className="w-20 h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                                    <div 
                                      className={`h-full rounded-full ${getUtilizationColor(utilization)}`}
                                      style={{ width: `${utilization}%` }}
                                    />
                                  </div>
                                  <span className="text-[10px] font-medium text-[#5A6872]">{utilization}%</span>
                                </div>
                              )}
                            </div>
                          </td>
                          
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getStatusBadge(warehouse.status)}`}>
                              {warehouse.status === 'active' ? (
                                <>
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Active
                                </>
                              ) : (
                                <>
                                  <XCircle className="h-3 w-3 mr-1" />
                                  Inactive
                                </>
                              )}
                            </span>
                          </td>
                          
                          <td className="px-4 py-3">
                            <div className="space-y-1">
                              {warehouse.phone && (
                                <div className="flex items-center text-xs">
                                  <Phone className="h-3 w-3 text-[#5A6872] mr-1.5" />
                                  <span className="text-[#2D4A53]">{warehouse.phone}</span>
                                </div>
                              )}
                              {warehouse.email && (
                                <div className="flex items-center text-xs">
                                  <Mail className="h-3 w-3 text-[#5A6872] mr-1.5" />
                                  <span className="text-[#2D4A53] truncate max-w-[120px]">{warehouse.email}</span>
                                </div>
                              )}
                              {!warehouse.phone && !warehouse.email && (
                                <span className="text-xs text-[#94A3B8]">No contact</span>
                              )}
                            </div>
                          </td>
                          
                          <td className="px-4 py-3 whitespace-nowrap text-right">
                            <div className="flex items-center justify-end space-x-1">
                              <button
                                onClick={() => handleView(warehouse)}
                                className="p-1.5 text-[#5A6872] hover:text-[#0B4F6C] hover:bg-[#0B4F6C]/5 rounded-lg transition-all duration-200"
                                title="View Details"
                              >
                                <Eye className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleEdit(warehouse)}
                                className="p-1.5 text-[#5A6872] hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                                title="Edit Warehouse"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(warehouse)}
                                className="p-1.5 text-[#5A6872] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all duration-200"
                                title="Delete Warehouse"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                <div className="text-xs text-[#5A6872]">
                  Showing <span className="font-medium text-[#0B4F6C]">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                  <span className="font-medium text-[#0B4F6C]">
                    {Math.min(currentPage * itemsPerPage, warehouses.length)}
                  </span> of{' '}
                  <span className="font-medium text-[#0B4F6C]">{warehouses.length}</span> warehouses
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-1.5 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-[0_2px_4px_-2px_rgba(0,0,0,0.02)]"
                  >
                    <ChevronLeft className="h-4 w-4 text-[#0B4F6C]" />
                  </button>
                  <div className="flex items-center space-x-1">
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 ${
                          currentPage === i + 1
                            ? 'bg-[#0B4F6C] text-white shadow-[0_4px_8px_-2px_rgba(11,79,108,0.2)]'
                            : 'bg-white text-[#0B4F6C] hover:bg-[#F8FAFC] border border-[#E2E8F0]'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-1.5 border border-[#E2E8F0] bg-white rounded-lg hover:bg-[#F8FAFC] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-[0_2px_4px_-2px_rgba(0,0,0,0.02)]"
                  >
                    <ChevronRight className="h-4 w-4 text-[#0B4F6C]" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Warehouse Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen px-4">
              <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
              <div className="relative bg-white rounded-xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.2)] w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-slideIn">
                <div className="px-5 py-4 border-b border-[#E2E8F0] bg-gradient-to-r from-[#0B4F6C] to-[#1B7A9E]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold text-white flex items-center">
                      <Warehouse className="h-4 w-4 mr-2" />
                      {selectedWarehouse ? 'Edit Warehouse' : 'Add New Warehouse'}
                    </h2>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="p-1 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                    >
                      <XCircle className="h-5 w-5" />
                    </button>
                  </div>
                </div>
                
                <form onSubmit={handleSubmit} className="p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Basic Information */}
                    <div className="md:col-span-2">
                      <h3 className="text-xs font-semibold text-[#0B4F6C] uppercase tracking-wider mb-3 flex items-center">
                        <Building2 className="h-3.5 w-3.5 mr-1.5" />
                        Basic Information
                      </h3>
                    </div>
                    
                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Warehouse Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., North Distribution Center"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Warehouse Code <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="code"
                        value={formData.code}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., WH-001"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Facility Type
                      </label>
                      <select
                        name="type"
                        value={formData.type}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] text-[#0B4F6C] appearance-none"
                      >
                        {warehouseTypes.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Location <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., North District"
                      />
                    </div>

                    {/* Address Information */}
                    <div className="md:col-span-2 mt-2">
                      <h3 className="text-xs font-semibold text-[#0B4F6C] uppercase tracking-wider mb-3 flex items-center">
                        <MapPin className="h-3.5 w-3.5 mr-1.5" />
                        Address Information
                      </h3>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Street Address
                      </label>
                      <textarea
                        name="address"
                        rows={2}
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C] resize-none"
                        placeholder="Enter full street address"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., New York"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        State/Province
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., NY"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="postalCode"
                        value={formData.postalCode}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., 10001"
                      />
                    </div>

                    {/* Contact Information */}
                    <div className="md:col-span-2 mt-2">
                      <h3 className="text-xs font-semibold text-[#0B4F6C] uppercase tracking-wider mb-3 flex items-center">
                        <Phone className="h-3.5 w-3.5 mr-1.5" />
                        Contact Information
                      </h3>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5A6872]" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5A6872]" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                          placeholder="warehouse@company.com"
                        />
                      </div>
                    </div>

                    {/* Capacity & Status */}
                    <div className="md:col-span-2 mt-2">
                      <h3 className="text-xs font-semibold text-[#0B4F6C] uppercase tracking-wider mb-3 flex items-center">
                        <Scale className="h-3.5 w-3.5 mr-1.5" />
                        Capacity & Status
                      </h3>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Total Capacity (units)
                      </label>
                      <input
                        type="number"
                        name="capacity"
                        min="0"
                        value={formData.capacity}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., 10000"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Current Stock (units)
                      </label>
                      <input
                        type="number"
                        name="currentStock"
                        min="0"
                        value={formData.currentStock}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                        placeholder="e.g., 5000"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Status
                      </label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] text-[#0B4F6C] appearance-none"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Operating Hours
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5A6872]" />
                        <input
                          type="text"
                          name="operatingHours"
                          value={formData.operatingHours}
                          onChange={handleInputChange}
                          className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C]"
                          placeholder="e.g., 24/7 or Mon-Fri 9am-6pm"
                        />
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-[#0B4F6C] mb-1.5">
                        Notes
                      </label>
                      <textarea
                        name="notes"
                        rows={2}
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B4F6C]/20 focus:border-[#0B4F6C] placeholder:text-[#94A3B8] text-[#0B4F6C] resize-none"
                        placeholder="Additional information about this warehouse..."
                      />
                    </div>
                  </div>

                  <div className="flex justify-end space-x-2 mt-6 pt-4 border-t border-[#E2E8F0]">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2 text-xs font-medium text-[#5A6872] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] hover:text-[#0B4F6C] transition-all duration-200"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-medium text-white bg-[#0B4F6C] rounded-lg hover:bg-[#1B7A9E] transition-all duration-200 shadow-[0_4px_8px_-2px_rgba(11,79,108,0.12)]"
                    >
                      {selectedWarehouse ? 'Update Warehouse' : 'Create Warehouse'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Warehouses;