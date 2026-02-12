import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Store, 
  MapPin, 
  Phone, 
  Mail, 
  Users, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  Filter,
  DollarSign,
  Clock,
  Calendar,
  X,
  ChevronLeft,
  ChevronRight,
  Building2,
  Tag
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Stores = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'retail',
    location: '',
    address: '',
    phone: '',
    email: '',
    manager: '',
    managerPhone: '',
    managerEmail: '',
    openingDate: '',
    operatingHours: '9:00 AM - 9:00 PM',
    area: '',
    capacity: '',
    status: 'active',
    notes: '',
  });

  const itemsPerPage = 10;

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const data = dummyDataService.getStores();
      setStores(data);
    } catch (error) {
      console.error('Error fetching stores:', error);
      toast.error('Failed to load stores');
      setStores([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleEdit = (store) => {
    setSelectedStore(store);
    setFormData({
      name: store.name || '',
      code: store.code || '',
      type: store.type || 'retail',
      location: store.location || '',
      address: store.address || '',
      phone: store.phone || '',
      email: store.email || '',
      manager: store.manager || '',
      managerPhone: store.managerPhone || '',
      managerEmail: store.managerEmail || '',
      openingDate: store.openingDate || '',
      operatingHours: store.operatingHours || '9:00 AM - 9:00 PM',
      area: store.area || '',
      capacity: store.capacity || '',
      status: store.status || 'active',
      notes: store.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (store) => {
    if (window.confirm(`Delete store "${store.name}"? This action cannot be undone.`)) {
      try {
        dummyDataService.deleteStore(store.id);
        toast.success('Store deleted successfully');
        fetchStores();
      } catch (error) {
        toast.error('Failed to delete store');
      }
    }
  };

  const handleView = (store) => {
    toast.success(`Viewing store: ${store.name}`);
  };

  const handleCreate = () => {
    setSelectedStore(null);
    setFormData({
      name: '',
      code: '',
      type: 'retail',
      location: '',
      address: '',
      phone: '',
      email: '',
      manager: '',
      managerPhone: '',
      managerEmail: '',
      openingDate: '',
      operatingHours: '9:00 AM - 9:00 PM',
      area: '',
      capacity: '',
      status: 'active',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      if (selectedStore) {
        dummyDataService.updateStore(selectedStore.id, formData);
        toast.success('Store updated successfully');
      } else {
        dummyDataService.createStore(formData);
        toast.success('Store created successfully');
      }
      
      setIsModalOpen(false);
      fetchStores();
    } catch (error) {
      console.error('Error saving store:', error);
      toast.error('Failed to save store');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Filter stores based on search and filters
  const filteredStores = stores.filter(store => {
    const matchesSearch = !searchTerm || 
      store.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.manager?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      store.address?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || store.status === statusFilter;
    const matchesType = typeFilter === 'all' || store.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredStores.length / itemsPerPage);
  const paginatedStores = filteredStores.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const stats = {
    totalStores: stores.length,
    activeStores: stores.filter(s => s.status === 'active').length,
    inactiveStores: stores.filter(s => s.status === 'inactive').length,
    totalCapacity: stores.reduce((sum, s) => sum + (parseInt(s.capacity) || 0), 0),
    retailStores: stores.filter(s => s.type === 'retail').length,
    wholesaleStores: stores.filter(s => s.type === 'wholesale').length,
  };

  const storeTypes = [
    { value: 'retail', label: 'Retail Store', icon: 'Store', color: 'emerald' },
    { value: 'wholesale', label: 'Wholesale Store', icon: 'Building2', color: 'blue' },
    { value: 'outlet', label: 'Outlet Store', icon: 'Tag', color: 'purple' },
    { value: 'popup', label: 'Pop-up Store', icon: 'Calendar', color: 'amber' },
    { value: 'warehouse', label: 'Warehouse Store', icon: 'Building2', color: 'slate' },
  ];

  const statusColors = {
    active: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    inactive: 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20',
  };

  const typeColors = {
    retail: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20',
    wholesale: 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20',
    outlet: 'bg-purple-50 text-purple-700 ring-1 ring-purple-600/20',
    popup: 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20',
    warehouse: 'bg-slate-50 text-slate-700 ring-1 ring-slate-600/20',
  };

  return (
    <div className="space-y-6 bg-[#F8FAFC] p-6 min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1E3A5F]">Store Management</h1>
          <p className="text-[#5A6872]">Manage retail locations, outlets, and warehouse stores</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCreate}
            className="flex items-center px-4 py-2.5 bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white rounded-lg hover:from-[#152B45] hover:to-[#0E1F33] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Store
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-[#1E3A5F] hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Total Stores</p>
              <p className="text-2xl font-bold text-[#1E3A5F]">{stats.totalStores}</p>
              <div className="flex items-center mt-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-1"></div>
                <span className="text-xs font-medium text-emerald-600">{stats.activeStores} active</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-[#1E3A5F]/10 rounded-lg flex items-center justify-center">
              <Store className="h-6 w-6 text-[#1E3A5F]" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-emerald-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Active Stores</p>
              <p className="text-2xl font-bold text-emerald-600">{stats.activeStores}</p>
              <p className="text-xs text-[#5A6872] mt-1">
                {stats.inactiveStores} inactive
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
              <Store className="h-6 w-6 text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-blue-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Store Types</p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full ring-1 ring-emerald-600/20">
                  Retail: {stats.retailStores}
                </span>
                <span className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full ring-1 ring-blue-600/20">
                  Wholesale: {stats.wholesaleStores}
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-6 border-l-4 border-purple-500 hover:shadow-md transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#5A6872]">Total Capacity</p>
              <p className="text-2xl font-bold text-[#1E3A5F]">{stats.totalCapacity.toLocaleString()}</p>
              <p className="text-xs text-purple-600 font-medium mt-1">units across all stores</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative md:col-span-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-[#1E3A5F]" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none placeholder-[#94A3B8] text-[#1E3A5F]"
              placeholder="Search by name, code, location..."
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-[#1E3A5F]" />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E3A5F] appearance-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Tag className="h-5 w-5 text-[#1E3A5F]" />
            </div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent outline-none text-[#1E3A5F] appearance-none"
            >
              <option value="all">All Types</option>
              {storeTypes.map(type => (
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
              className="w-full px-4 py-2.5 border border-[#E2E8F0] bg-white text-[#1E3A5F] rounded-lg hover:bg-[#F0F4F8] transition-all duration-300 font-medium flex items-center justify-center"
            >
              <X className="h-4 w-4 mr-2" />
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Stores Table */}
      {loading ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-[#E2E8F0]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1E3A5F] mx-auto"></div>
          <p className="mt-4 text-[#5A6872] font-medium">Loading stores...</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#E2E8F0]">
              <thead className="bg-[#F8FAFC]">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Store
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Manager
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-[#5A6872] uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-[#E2E8F0]">
                {paginatedStores.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 bg-[#1E3A5F]/10 rounded-full flex items-center justify-center mb-4">
                          <Store className="h-10 w-10 text-[#1E3A5F]" />
                        </div>
                        <p className="text-lg font-medium text-[#1E3A5F]">No stores found</p>
                        <p className="text-sm text-[#5A6872] mt-1">Get started by adding your first store location</p>
                        <button
                          onClick={handleCreate}
                          className="mt-4 px-4 py-2.5 bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white rounded-lg hover:from-[#152B45] hover:to-[#0E1F33] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20 flex items-center"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Your First Store
                        </button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginatedStores.map((store) => (
                    <tr key={store.id} className="hover:bg-[#F8FAFC] transition-colors duration-200">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0">
                            <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A5F] to-[#152B45] rounded-lg flex items-center justify-center shadow-md shadow-[#1E3A5F]/20">
                              <Store className="h-5 w-5 text-white" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-semibold text-[#1E3A5F]">{store.name}</p>
                            <p className="text-xs text-[#5FA3A0] font-mono">{store.code}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-start">
                          <MapPin className="h-4 w-4 text-[#1E3A5F] mr-2 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-[#1E3A5F]">{store.location || 'N/A'}</p>
                            <p className="text-xs text-[#5A6872]">{store.address?.split(',')[0] || ''}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="space-y-1.5">
                          {store.phone && (
                            <div className="flex items-center text-sm">
                              <Phone className="h-4 w-4 text-[#1E3A5F] mr-2 flex-shrink-0" />
                              <span className="text-[#2D4A53]">{store.phone}</span>
                            </div>
                          )}
                          {store.email && (
                            <div className="flex items-center text-sm">
                              <Mail className="h-4 w-4 text-[#1E3A5F] mr-2 flex-shrink-0" />
                              <span className="text-[#2D4A53]">{store.email}</span>
                            </div>
                          )}
                          {!store.phone && !store.email && (
                            <span className="text-sm text-[#94A3B8]">No contact</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Users className="h-4 w-4 text-[#1E3A5F] mr-2 flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium text-[#1E3A5F]">
                              {store.manager || 'Not assigned'}
                            </p>
                            {store.managerPhone && (
                              <p className="text-xs text-[#5A6872]">{store.managerPhone}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1.5 text-xs font-medium rounded-full flex items-center w-fit ${
                          typeColors[store.type] || 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20'
                        }`}>
                          {store.type === 'retail' && <Store className="h-3 w-3 mr-1" />}
                          {store.type === 'wholesale' && <Building2 className="h-3 w-3 mr-1" />}
                          {store.type === 'outlet' && <Tag className="h-3 w-3 mr-1" />}
                          {store.type === 'popup' && <Calendar className="h-3 w-3 mr-1" />}
                          {store.type === 'warehouse' && <Building2 className="h-3 w-3 mr-1" />}
                          {store.type?.charAt(0).toUpperCase() + store.type?.slice(1) || 'Retail'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1.5 text-xs font-medium rounded-full flex items-center w-fit ${
                          statusColors[store.status] || 'bg-slate-100 text-slate-700 ring-1 ring-slate-600/20'
                        }`}>
                          {store.status === 'active' ? (
                            <>
                              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5"></span>
                              Active
                            </>
                          ) : (
                            <>
                              <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-1.5"></span>
                              Inactive
                            </>
                          )}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleView(store)}
                            className="p-2 text-[#1E3A5F] hover:text-[#152B45] bg-[#1E3A5F]/5 hover:bg-[#1E3A5F]/10 rounded-lg transition-all duration-200"
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleEdit(store)}
                            className="p-2 text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-all duration-200"
                            title="Edit Store"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(store)}
                            className="p-2 text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-all duration-200"
                            title="Delete Store"
                          >
                            <Trash2 className="h-4 w-4" />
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
                  {Math.min(currentPage * itemsPerPage, filteredStores.length)}
                </span> of{' '}
                <span className="font-medium text-[#1E3A5F]">{filteredStores.length}</span> stores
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

      {/* Add/Edit Store Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="fixed inset-0 bg-black/50" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 max-h-[90vh] overflow-y-auto animate-slideIn">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#1E3A5F] to-[#152B45] bg-clip-text text-transparent">
                  {selectedStore ? 'Edit Store Information' : 'Add New Store Location'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-[#5A6872] hover:text-[#1E3A5F] bg-[#F8FAFC] hover:bg-[#E2E8F0] p-2 rounded-lg transition-all duration-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                      Store Name *
                    </label>
                    <div className="relative">
                      <Store className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                        placeholder="e.g., Downtown Store"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                      Store Code *
                    </label>
                    <input
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                      placeholder="e.g., ST-001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                      Store Type *
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] appearance-none"
                    >
                      {storeTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] appearance-none"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {/* Location Information */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-lg font-semibold text-[#1E3A5F] mb-4 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                    Location Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Location/Area *
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="text"
                          name="location"
                          value={formData.location}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="e.g., Downtown"
                        />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Full Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                        placeholder="123 Main Street, City, State, ZIP"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-lg font-semibold text-[#1E3A5F] mb-4 flex items-center">
                    <Phone className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="store@example.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Store Manager Information */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-lg font-semibold text-[#1E3A5F] mb-4 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                    Store Manager
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Manager Name
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="text"
                          name="manager"
                          value={formData.manager}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Manager Phone
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="tel"
                          name="managerPhone"
                          value={formData.managerPhone}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Manager Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="email"
                          name="managerEmail"
                          value={formData.managerEmail}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="manager@example.com"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Store Specifications */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-lg font-semibold text-[#1E3A5F] mb-4 flex items-center">
                    <Building2 className="h-5 w-5 mr-2 text-[#1E3A5F]" />
                    Store Specifications
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Opening Date
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="date"
                          name="openingDate"
                          value={formData.openingDate}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Operating Hours
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#1E3A5F]" />
                        <input
                          type="text"
                          name="operatingHours"
                          value={formData.operatingHours}
                          onChange={handleInputChange}
                          className="w-full pl-10 pr-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                          placeholder="9:00 AM - 9:00 PM"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Area (sq ft)
                      </label>
                      <input
                        type="number"
                        name="area"
                        min="0"
                        value={formData.area}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                        placeholder="1500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                        Capacity (units)
                      </label>
                      <input
                        type="number"
                        name="capacity"
                        min="0"
                        value={formData.capacity}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8]"
                        placeholder="5000"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div className="border-t border-[#E2E8F0] pt-5">
                  <label className="block text-sm font-semibold text-[#1E3A5F] mb-2">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A5F] focus:border-transparent text-[#1E3A5F] placeholder-[#94A3B8] resize-none"
                    placeholder="Additional notes about this store location, special features, or requirements..."
                  />
                </div>

                {/* Form Actions */}
                <div className="flex justify-end space-x-3 pt-5 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 border border-[#E2E8F0] bg-white text-[#5A6872] rounded-lg hover:bg-[#F8FAFC] transition-all duration-300 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-[#1E3A5F] to-[#152B45] text-white rounded-lg hover:from-[#152B45] hover:to-[#0E1F33] transition-all duration-300 shadow-lg shadow-[#1E3A5F]/20 font-medium"
                  >
                    {selectedStore ? 'Update Store' : 'Create Store'}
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

export default Stores;