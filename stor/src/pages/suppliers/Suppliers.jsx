import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  Edit2, 
  Trash2, 
  Eye,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Globe,
  CreditCard,
  FileText,
  AlertCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: 'US',
    postalCode: '',
    website: '',
    taxId: '',
    paymentTerms: 'net_30',
    status: 'active',
    notes: '',
  });

  const itemsPerPage = 8;

  useEffect(() => {
    fetchSuppliers();
  }, [searchTerm, statusFilter]);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      let data = dummyDataService.getSuppliers();
      
      // Apply search filter
      if (searchTerm) {
        data = data.filter(supplier =>
          supplier.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.contactPerson?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.city?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Apply status filter
      if (statusFilter !== 'all') {
        data = data.filter(supplier => supplier.status === statusFilter);
      }
      
      setSuppliers(data);
      setCurrentPage(1);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      toast.error('Failed to load suppliers');
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (supplier) => {
    setSelectedSupplier(supplier);
    setFormData({
      name: supplier.name || '',
      contactPerson: supplier.contactPerson || '',
      email: supplier.email || '',
      phone: supplier.phone || '',
      address: supplier.address || '',
      city: supplier.city || '',
      state: supplier.state || '',
      country: supplier.country || 'US',
      postalCode: supplier.postalCode || '',
      website: supplier.website || '',
      taxId: supplier.taxId || '',
      paymentTerms: supplier.paymentTerms || 'net_30',
      status: supplier.status || 'active',
      notes: supplier.notes || '',
    });
    setIsModalOpen(true);
  };

  const handleDelete = (supplier) => {
    if (window.confirm(`Delete supplier "${supplier.name}"?`)) {
      try {
        dummyDataService.deleteSupplier(supplier.id);
        toast.success('Supplier deleted successfully');
        fetchSuppliers();
      } catch (error) {
        toast.error('Failed to delete supplier');
      }
    }
  };

  const handleView = (supplier) => {
    toast.success(`Viewing supplier: ${supplier.name}`);
  };

  const handleCreate = () => {
    setSelectedSupplier(null);
    setFormData({
      name: '',
      contactPerson: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      country: 'US',
      postalCode: '',
      website: '',
      taxId: '',
      paymentTerms: 'net_30',
      status: 'active',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      if (selectedSupplier) {
        dummyDataService.updateSupplier(selectedSupplier.id, formData);
        toast.success('Supplier updated successfully');
      } else {
        dummyDataService.createSupplier(formData);
        toast.success('Supplier created successfully');
      }
      
      setIsModalOpen(false);
      fetchSuppliers();
    } catch (error) {
      toast.error('Failed to save supplier');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    fetchSuppliers();
  };

  // Pagination
  const totalPages = Math.ceil(suppliers.length / itemsPerPage);
  const paginatedSuppliers = suppliers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Stats
  const activeSuppliers = suppliers.filter(s => s.status === 'active').length;
  const totalProducts = suppliers.reduce((sum, s) => sum + (s.products?.length || 0), 0);

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Header - White Professional */}
      <div className="flex-none bg-white border-b border-slate-200 shadow-sm z-20">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Suppliers</h1>
              <p className="text-sm text-slate-600 mt-0.5">Manage your suppliers and vendors</p>
            </div>
            <button
              onClick={handleCreate}
              className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-sm transition-all hover:shadow-md"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              Add Supplier
            </button>
          </div>

          {/* Filters */}
          <div className="mt-4">
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search suppliers by name, email, or contact person..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                />
              </div>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 min-w-[140px]"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              {(searchTerm || statusFilter !== 'all') && (
                <button
                  onClick={handleClearFilters}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 text-sm transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Scrollable */}
      <div className="flex-1 overflow-y-auto bg-slate-50 px-6 py-4 scroll-smooth">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-3 border-indigo-600 border-t-transparent"></div>
          </div>
        ) : suppliers.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="bg-white rounded-xl p-10 text-center border border-slate-200 shadow-lg max-w-md">
              <Building2 className="h-16 w-16 mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No suppliers found</h3>
              <p className="text-slate-600 mb-6">Get started by adding your first supplier</p>
              <button
                onClick={handleCreate}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-lg"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Add Supplier
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-indigo-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Suppliers</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{suppliers.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-emerald-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active</p>
                <p className="text-2xl font-bold text-emerald-600 mt-1">{activeSuppliers}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-amber-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Inactive</p>
                <p className="text-2xl font-bold text-amber-600 mt-1">{suppliers.length - activeSuppliers}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-purple-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Products</p>
                <p className="text-2xl font-bold text-purple-600 mt-1">{totalProducts}</p>
              </div>
            </div>

            {/* Suppliers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 pb-6">
              {paginatedSuppliers.map((supplier) => (
                <div 
                  key={supplier.id} 
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-slate-200 group"
                >
                  <div className="p-5">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          supplier.status === 'active' 
                            ? 'bg-indigo-100 text-indigo-600' 
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          <Building2 className="h-6 w-6" />
                        </div>
                        <div className="ml-3">
                          <h3 className="text-lg font-semibold text-slate-900">{supplier.name}</h3>
                          <p className="text-sm text-slate-600 mt-0.5">{supplier.contactPerson}</p>
                        </div>
                      </div>
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                        supplier.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {supplier.status}
                      </span>
                    </div>

                    {/* Contact Info */}
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="flex items-center text-sm text-slate-600">
                        <Mail className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0" />
                        <span className="truncate">{supplier.email}</span>
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <Phone className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0" />
                        <span>{supplier.phone}</span>
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <MapPin className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0" />
                        <span className="truncate">
                          {supplier.city}, {supplier.country}
                        </span>
                      </div>
                      <div className="flex items-center text-sm text-slate-600">
                        <CreditCard className="h-4 w-4 text-slate-400 mr-2 flex-shrink-0" />
                        <span className="capitalize">{supplier.paymentTerms?.replace('_', ' ')}</span>
                      </div>
                    </div>

                    {/* Address */}
                    {supplier.address && (
                      <p className="mt-3 text-xs text-slate-500 border-t border-slate-100 pt-3">
                        <span className="font-medium">Address:</span> {supplier.address}
                        {supplier.postalCode && `, ${supplier.postalCode}`}
                      </p>
                    )}

                    {/* Products Count & Actions */}
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
                          {supplier.products?.length || 0} products
                        </span>
                        {supplier.taxId && (
                          <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">
                            TAX: {supplier.taxId}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => handleView(supplier)}
                          className="p-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
                          title="View Supplier"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleEdit(supplier)}
                          className="p-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
                          title="Edit Supplier"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(supplier)}
                          className="p-2 bg-rose-50 text-rose-700 rounded-lg hover:bg-rose-600 hover:text-white transition-colors"
                          title="Delete Supplier"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Notes */}
                    {supplier.notes && (
                      <div className="mt-3 text-xs text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-200">
                        <FileText className="h-3.5 w-3.5 inline mr-1 text-slate-400" />
                        {supplier.notes}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between bg-white rounded-xl shadow-sm p-4 border border-slate-200">
                <p className="text-sm text-slate-600">
                  Showing <span className="font-semibold text-indigo-600">{(currentPage - 1) * itemsPerPage + 1}</span> -{' '}
                  <span className="font-semibold text-indigo-600">{Math.min(currentPage * itemsPerPage, suppliers.length)}</span> of{' '}
                  <span className="font-semibold text-indigo-600">{suppliers.length}</span> suppliers
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">
                    {currentPage}
                  </span>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Supplier Modal - Professional */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 py-8">
            <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 max-h-[90vh] overflow-y-auto border border-slate-200">
              <div className="flex justify-between items-center mb-4 sticky top-0 bg-white pt-2 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedSupplier ? 'Edit Supplier' : 'Add New Supplier'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {selectedSupplier ? 'Update supplier information' : 'Fill in the supplier details'}
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-500 hover:bg-slate-100 rounded-full p-2 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Company Information */}
                  <div className="md:col-span-2">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
                      <Building2 className="h-4 w-4 mr-2 text-indigo-500" />
                      Company Information
                    </h3>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Supplier Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="e.g., Tech Supplies Inc."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Tax ID / VAT
                    </label>
                    <input
                      type="text"
                      name="taxId"
                      value={formData.taxId}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="e.g., 12-3456789"
                    />
                  </div>

                  {/* Contact Information */}
                  <div className="md:col-span-2 mt-2">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
                      <Mail className="h-4 w-4 mr-2 text-indigo-500" />
                      Contact Information
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Contact Person <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="contactPerson"
                      value={formData.contactPerson}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="e.g., John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="contact@supplier.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Phone <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Website
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="https://example.com"
                    />
                  </div>

                  {/* Address Information */}
                  <div className="md:col-span-2 mt-2">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-indigo-500" />
                      Address Information
                    </h3>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="123 Business St"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="New York"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="NY"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Country
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900"
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="JP">Japan</option>
                      <option value="CN">China</option>
                      <option value="IN">India</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="10001"
                    />
                  </div>

                  {/* Business Settings */}
                  <div className="md:col-span-2 mt-2">
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
                      <CreditCard className="h-4 w-4 mr-2 text-indigo-500" />
                      Business Settings
                    </h3>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Payment Terms
                    </label>
                    <select
                      name="paymentTerms"
                      value={formData.paymentTerms}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900"
                    >
                      <option value="net_15">Net 15 Days</option>
                      <option value="net_30">Net 30 Days</option>
                      <option value="net_45">Net 45 Days</option>
                      <option value="net_60">Net 60 Days</option>
                      <option value="due_on_receipt">Due on Receipt</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900"
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>

                  {/* Notes */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                      placeholder="Additional notes about this supplier..."
                    />
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 text-sm font-medium transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors shadow-sm"
                  >
                    {selectedSupplier ? 'Update Supplier' : 'Create Supplier'}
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

export default Suppliers;