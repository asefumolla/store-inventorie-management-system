import React, { useState, useEffect, useMemo } from 'react';
import {
  Plus,
  ShoppingBag,
  Users,
  DollarSign,
  TrendingUp,
  Filter,
  Calendar,
  Eye,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService } from '../../data/dummyData';
import SalesForm from './Sales.form';

const Sales = () => {
  const [sales, setSales] = useState([]);
  const [stores, setStores] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    fetchSales();
    fetchStores();
    fetchCustomers();
    fetchProducts();
  }, []);

  const fetchSales = async () => {
    try {
      setLoading(true);
      const data = dummyDataService.getSales();
      setSales(data);
    } catch (error) {
      console.error('Failed to load sales:', error);
      toast.error('Failed to load sales');
      setSales([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchStores = async () => {
    try {
      const data = dummyDataService.getStores();
      setStores(data.filter(s => s.status === 'active'));
    } catch (error) {
      console.error('Failed to load stores:', error);
      setStores([]);
    }
  };

  const fetchCustomers = async () => {
    try {
      const data = dummyDataService.getCustomers();
      setCustomers(data.filter(c => c.status === 'active'));
    } catch (error) {
      console.error('Failed to load customers:', error);
      setCustomers([]);
    }
  };

  const fetchProducts = async () => {
    try {
      const data = dummyDataService.getProducts();
      setProducts(data.filter(p => p.status === 'active'));
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
  };

  const handleEdit = (sale) => {
    setSelectedSale(sale);
    setIsModalOpen(true);
  };

  const handleDelete = (sale) => {
    if (window.confirm(`Delete sale "${sale.saleNumber}"? This action cannot be undone.`)) {
      try {
        dummyDataService.deleteSale(sale.id);
        toast.success('Sale deleted successfully');
        fetchSales();
      } catch (error) {
        toast.error('Failed to delete sale');
      }
    }
  };

  const handleView = (sale) => {
    toast.success(`Viewing sale: ${sale.saleNumber}`);
  };

  const handleCreate = () => {
    setSelectedSale(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedSale(null);
  };

  const handleSave = async (saleData) => {
    try {
      if (selectedSale) {
        dummyDataService.updateSale(selectedSale.id, saleData);
        toast.success('Sale updated successfully');
      } else {
        dummyDataService.createSale(saleData);
        toast.success('Sale created successfully');
      }
      
      setIsModalOpen(false);
      setSelectedSale(null);
      fetchSales();
    } catch (error) {
      console.error('Error saving sale:', error);
      toast.error('Failed to save sale');
    }
  };

  const calculateSalesStats = () => {
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    
    const todaySales = sales.filter(s => {
      const saleDate = new Date(s.saleDate);
      return saleDate.toISOString().split('T')[0] === todayString;
    });
    
    const monthlySales = sales.filter(s => {
      const saleDate = new Date(s.saleDate);
      return saleDate.getMonth() === thisMonth && 
             saleDate.getFullYear() === thisYear;
    });
    
    const totalRevenue = sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
    const todayRevenue = todaySales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
    const monthlyRevenue = monthlySales.reduce((sum, s) => sum + (s.totalAmount || 0), 0);
    const averageOrderValue = sales.length > 0 ? totalRevenue / sales.length : 0;
    
    return {
      totalSales: sales.length,
      totalRevenue: totalRevenue.toFixed(2),
      todaySales: todaySales.length,
      todayRevenue: todayRevenue.toFixed(2),
      monthlySales: monthlySales.length,
      monthlyRevenue: monthlyRevenue.toFixed(2),
      averageOrderValue: averageOrderValue.toFixed(2),
    };
  };

  const stats = calculateSalesStats();

  // Filter sales based on search and status
  const filteredSales = useMemo(() => {
    let filtered = sales;
    
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(sale => 
        sale.saleNumber?.toLowerCase().includes(searchLower) ||
        sale.customerName?.toLowerCase().includes(searchLower) ||
        sale.storeName?.toLowerCase().includes(searchLower)
      );
    }
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(sale => sale.status === statusFilter);
    }
    
    return filtered;
  }, [sales, searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredSales.length / itemsPerPage);
  const paginatedSales = filteredSales.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Sales Dashboard
            </h1>
            <p className="text-slate-500 font-medium">
              Manage sales transactions and orders
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={handleCreate}
              className="flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-500/20 font-medium"
            >
              <Plus className="h-5 w-5 mr-2" />
              New Sale
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Total Sales</p>
                <p className="text-3xl font-bold text-slate-800">{stats.totalSales}</p>
                <p className="text-sm font-semibold text-emerald-600">
                  ${stats.totalRevenue} revenue
                </p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center">
                <ShoppingBag className="h-7 w-7 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Today's Sales</p>
                <p className="text-3xl font-bold text-slate-800">{stats.todaySales}</p>
                <p className="text-sm font-semibold text-emerald-600">
                  ${stats.todayRevenue} revenue
                </p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl flex items-center justify-center">
                <Calendar className="h-7 w-7 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">This Month</p>
                <p className="text-3xl font-bold text-slate-800">{stats.monthlySales}</p>
                <p className="text-sm font-semibold text-emerald-600">
                  ${stats.monthlyRevenue} revenue
                </p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl flex items-center justify-center">
                <TrendingUp className="h-7 w-7 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Avg. Order Value</p>
                <p className="text-3xl font-bold text-slate-800">${stats.averageOrderValue}</p>
                <p className="text-sm font-semibold text-amber-600">Per transaction</p>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-amber-50 to-amber-100 rounded-2xl flex items-center justify-center">
                <DollarSign className="h-7 w-7 text-amber-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search by invoice, customer, or store..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none placeholder-slate-400 text-slate-700"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-slate-700 appearance-none cursor-pointer"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="refunded">Refunded</option>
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
                className="w-full px-5 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-50 transition-all duration-200 font-medium flex items-center justify-center"
              >
                <Filter className="h-5 w-5 mr-2" />
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Sales Table */}
        {loading ? (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-slate-600 font-medium">Loading sales...</p>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Invoice
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Details
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Payment
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {paginatedSales.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center">
                          <div className="w-20 h-20 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                            <ShoppingBag className="h-10 w-10 text-slate-400" />
                          </div>
                          <p className="text-lg font-semibold text-slate-800">No sales found</p>
                          <p className="text-sm text-slate-500 mt-1">Get started by creating your first sale</p>
                          <button
                            onClick={handleCreate}
                            className="mt-4 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg shadow-blue-500/20 font-medium flex items-center"
                          >
                            <Plus className="h-5 w-5 mr-2" />
                            Create First Sale
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedSales.map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <p className="font-semibold text-slate-800">{sale.saleNumber}</p>
                            <p className="text-sm text-slate-500">{sale.storeName}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <div className="flex items-center text-slate-600">
                              <ShoppingBag className="h-4 w-4 text-slate-400 mr-2" />
                              <span className="text-sm font-medium">{sale.quantity || 0} items</span>
                            </div>
                            <p className="text-sm text-slate-500 ml-6">{sale.customerName || 'Walk-in Customer'}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-lg font-bold text-slate-800">
                            ${sale.totalAmount?.toFixed(2)}
                          </p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <p className="text-sm text-slate-600">
                            {new Date(sale.saleDate).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            sale.paymentStatus === 'paid'
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                              : sale.paymentStatus === 'pending'
                              ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'
                              : 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
                          }`}>
                            {sale.paymentStatus?.charAt(0).toUpperCase() + sale.paymentStatus?.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            sale.status === 'completed'
                              ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                              : sale.status === 'pending'
                              ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20'
                              : 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
                          }`}>
                            {sale.status?.charAt(0).toUpperCase() + sale.status?.slice(1)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => handleView(sale)}
                              className="p-2 text-slate-600 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 rounded-lg transition-all duration-200"
                              title="View Details"
                            >
                              <Eye className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleEdit(sale)}
                              className="p-2 text-slate-600 hover:text-emerald-600 bg-slate-100 hover:bg-emerald-50 rounded-lg transition-all duration-200"
                              title="Edit Sale"
                            >
                              <Edit2 className="h-5 w-5" />
                            </button>
                            <button
                              onClick={() => handleDelete(sale)}
                              className="p-2 text-slate-600 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-lg transition-all duration-200"
                              title="Delete Sale"
                            >
                              <Trash2 className="h-5 w-5" />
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
              <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/50 flex items-center justify-between">
                <div className="text-sm text-slate-600">
                  Showing <span className="font-semibold text-slate-800">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
                  <span className="font-semibold text-slate-800">
                    {Math.min(currentPage * itemsPerPage, filteredSales.length)}
                  </span> of{' '}
                  <span className="font-semibold text-slate-800">{filteredSales.length}</span> sales
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <ChevronLeft className="h-5 w-5 text-slate-600" />
                  </button>
                  <div className="flex items-center space-x-1">
                    {[...Array(Math.min(5, totalPages))].map((_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-10 h-10 rounded-lg font-medium transition-all duration-200 ${
                            currentPage === pageNum
                              ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/20'
                              : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <ChevronRight className="h-5 w-5 text-slate-600" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sales Form Modal */}
        <SalesForm
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onSave={handleSave}
          sale={selectedSale}
          stores={stores}
          customers={customers}
          products={products}
        />
      </div>
    </div>
  );
};

export default Sales;