import React, { useState, useEffect } from 'react';
import {
  Package,
  Warehouse,
  Store,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Users,
  Truck,
  BarChart3,
  Calendar,
  ShoppingCart
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { 
  dummyDataService, 
  dummySales, 
  dummyPurchases, 
  dummyProducts, 
  dummyCategories,
  dummyCustomers,
  dummySuppliers
} from '../../data/dummyData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({});
  const [salesData, setSalesData] = useState([]);
  const [inventoryData, setInventoryData] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);
  const [chartType, setChartType] = useState('line');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const dashboardStats = dummyDataService.getDashboardStats();
      setStats(dashboardStats);
      generateSalesData();
      generateInventoryData();
      generateRecentActivities();
    } catch (error) {
      console.error('Dashboard fetch error:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const generateSalesData = () => {
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      
      const monthlySales = dummySales.filter(sale => {
        const saleDate = new Date(sale.saleDate);
        return saleDate.getMonth() === date.getMonth() && 
               saleDate.getFullYear() === date.getFullYear();
      });
      
      const monthlyRevenue = monthlySales.reduce((sum, sale) => 
        sum + (sale.totalAmount || 0), 0
      );

      return {
        month: date.toLocaleString('default', { month: 'short' }),
        sales: monthlyRevenue,
        count: monthlySales.length
      };
    }).reverse();

    setSalesData(last6Months);
  };

  const generateInventoryData = () => {
    const categoryCount = {};
    dummyProducts.forEach(product => {
      const category = dummyCategories.find(c => c.id === product.category)?.name || 'Uncategorized';
      categoryCount[category] = (categoryCount[category] || 0) + 1;
    });

    const data = Object.entries(categoryCount).map(([name, value]) => ({
      name: name.length > 15 ? name.substring(0, 12) + '...' : name,
      value,
      fullName: name
    }));

    setInventoryData(data);
  };

  const generateRecentActivities = () => {
    const purchaseActivities = dummyPurchases.slice(0, 3).map(purchase => ({
      id: purchase.id,
      action: `Purchase from ${purchase.supplierName}`,
      type: 'purchase',
      user: 'System',
      time: new Date(purchase.purchaseDate).toLocaleString(),
      amount: `$${purchase.totalAmount.toFixed(2)}`,
    }));

    const salesActivities = dummySales.slice(0, 2).map(sale => ({
      id: sale.id,
      action: `Sale to ${sale.customerName}`,
      type: 'sale',
      user: 'System',
      time: new Date(sale.saleDate).toLocaleString(),
      amount: `$${sale.totalAmount.toFixed(2)}`,
    }));

    const allActivities = [...purchaseActivities, ...salesActivities]
      .sort((a, b) => new Date(b.time) - new Date(a.time))
      .slice(0, 5);

    setRecentActivities(allActivities);
  };

  const handleAddProduct = () => {
    navigate('/products?action=create');
  };

  const handleCreatePurchase = () => {
    navigate('/purchases?action=create');
  };

  const handleDistribute = () => {
    navigate('/distributions?action=create');
  };

  const handleNewSale = () => {
    navigate('/sales?action=create');
  };

  const handleViewAllActivities = () => {
    navigate('/requests');
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts?.toLocaleString() || '0',
      icon: Package,
      color: 'bg-indigo-600',
      lightColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
      trendColor: 'text-indigo-700',
      bgOpacity: 'bg-indigo-600/10',
      trend: stats.totalProducts > 0 ? `+${Math.floor(Math.random() * 20)}%` : 'No data',
    },
    {
      title: 'Warehouses',
      value: stats.totalWarehouses || '0',
      icon: Warehouse,
      color: 'bg-emerald-600',
      lightColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      trendColor: 'text-emerald-700',
      bgOpacity: 'bg-emerald-600/10',
      trend: stats.totalWarehouses > 0 ? `+${Math.floor(Math.random() * 5)}` : 'No data',
    },
    {
      title: 'Stores',
      value: stats.totalStores || '0',
      icon: Store,
      color: 'bg-purple-600',
      lightColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      trendColor: 'text-purple-700',
      bgOpacity: 'bg-purple-600/10',
      trend: stats.totalStores > 0 ? `+${Math.floor(Math.random() * 3)}` : 'No data',
    },
    {
      title: 'Monthly Sales',
      value: `$${(stats.monthlySales || 0).toLocaleString()}`,
      icon: DollarSign,
      color: 'bg-amber-600',
      lightColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      trendColor: 'text-amber-700',
      bgOpacity: 'bg-amber-600/10',
      trend: stats.monthlySales > 0 ? `+${Math.floor(Math.random() * 30)}%` : 'No sales',
    },
    {
      title: 'Low Stock',
      value: stats.lowStock || '0',
      icon: AlertTriangle,
      color: stats.lowStock > 0 ? 'bg-rose-600' : 'bg-emerald-600',
      lightColor: stats.lowStock > 0 ? 'bg-rose-50' : 'bg-emerald-50',
      textColor: stats.lowStock > 0 ? 'text-rose-600' : 'text-emerald-600',
      trendColor: stats.lowStock > 0 ? 'text-rose-700' : 'text-emerald-700',
      bgOpacity: stats.lowStock > 0 ? 'bg-rose-600/10' : 'bg-emerald-600/10',
      trend: stats.lowStock > 0 ? 'Attention' : 'Good',
    },
    {
      title: 'Pending Orders',
      value: stats.pendingOrders || '0',
      icon: TrendingUp,
      color: 'bg-orange-600',
      lightColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      trendColor: 'text-orange-700',
      bgOpacity: 'bg-orange-600/10',
      trend: stats.pendingOrders > 0 ? `${stats.pendingOrders} pending` : 'All clear',
    },
    {
      title: 'Customers',
      value: stats.totalCustomers?.toLocaleString() || '0',
      icon: Users,
      color: 'bg-sky-600',
      lightColor: 'bg-sky-50',
      textColor: 'text-sky-600',
      trendColor: 'text-sky-700',
      bgOpacity: 'bg-sky-600/10',
      trend: stats.totalCustomers > 0 ? `+${Math.floor(Math.random() * 25)}%` : 'No customers',
    },
    {
      title: 'Total Revenue',
      value: `$${(stats.totalRevenue || stats.monthlySales || 0).toLocaleString()}`,
      icon: BarChart3,
      color: 'bg-teal-600',
      lightColor: 'bg-teal-50',
      textColor: 'text-teal-600',
      trendColor: 'text-teal-700',
      bgOpacity: 'bg-teal-600/10',
      trend: stats.totalRevenue > 0 ? `+${Math.floor(Math.random() * 35)}%` : 'No revenue',
    },
  ];

  const COLORS = ['#4f46e5', '#059669', '#7c3aed', '#d97706', '#0284c7', '#8b5cf6'];

  if (loading) {
    return (
      <div className="space-y-4 p-4 md:p-6 bg-slate-50 min-h-screen">
        <div className="flex justify-between items-start">
          <div>
            <div className="h-7 bg-slate-200 rounded w-48 mb-2"></div>
            <div className="h-5 bg-slate-200 rounded w-64"></div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-5 border border-slate-100">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-20"></div>
                  <div className="h-7 bg-slate-200 rounded w-16"></div>
                  <div className="h-4 bg-slate-200 rounded w-14"></div>
                </div>
                <div className="p-3 rounded-xl bg-slate-100">
                  <div className="h-6 w-6 bg-slate-300 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-6 bg-slate-50 min-h-screen">
      {/* Header - Professional */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-600 mt-1">Welcome back! Here's your business overview</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-soft border border-slate-200">
          <Calendar className="h-4 w-4 text-slate-500" />
          <span className="text-sm font-medium text-slate-700">
            {new Date().toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}
          </span>
        </div>
      </div>

      {/* Stats Grid - Professional Colors */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-soft border border-slate-200 p-5 hover:shadow-medium transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">
                  {stat.title}
                </p>
                <p className="text-2xl font-bold text-slate-900 mb-2">{stat.value}</p>
                <div className={`inline-flex items-center px-2 py-1 rounded-full text-[11px] font-medium ${stat.lightColor} ${stat.textColor} border ${stat.color.replace('bg-', 'border-')}/20`}>
                  <span className="flex items-center gap-1">
                    {stat.trend.includes('+') && '↑'}
                    {stat.trend === 'Attention' && '⚠'}
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgOpacity} ml-2`}>
                <stat.icon className={`h-5 w-5 ${stat.textColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Sales Overview</h3>
              <p className="text-xs text-slate-500 mt-1">Last 6 months performance</p>
            </div>
            <div className="w-32">
              <select
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white text-slate-700"
              >
                <option value="line">Line Chart</option>
                <option value="bar">Bar Chart</option>
              </select>
            </div>
          </div>
          
          <div className="h-64 w-full">
            {salesData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'line' ? (
                  <LineChart data={salesData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} axisLine={{ stroke: '#e2e8f0' }} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={{ stroke: '#e2e8f0' }} width={40} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                      contentStyle={{ fontSize: '11px', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
                    />
                    <Line type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3, fill: '#4f46e5' }} activeDot={{ r: 5, fill: '#4f46e5' }} name="Revenue" />
                  </LineChart>
                ) : (
                  <BarChart data={salesData} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={11} tickLine={false} axisLine={{ stroke: '#e2e8f0' }} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={{ stroke: '#e2e8f0' }} width={40} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                      formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                      contentStyle={{ fontSize: '11px', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
                    />
                    <Bar dataKey="sales" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={30} name="Revenue" />
                  </BarChart>
                )}
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                <p className="text-sm">No sales data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Inventory Distribution */}
        <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-900">Inventory by Category</h3>
            <p className="text-xs text-slate-500 mt-1">Product distribution across categories</p>
          </div>
          
          <div className="h-64 w-full">
            {inventoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <Pie
                    data={inventoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    innerRadius={40}
                    dataKey="value"
                    paddingAngle={2}
                  >
                    {inventoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="white" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name, props) => [`${value} products`, props.payload.fullName]}
                    contentStyle={{ fontSize: '11px', padding: '8px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400">
                <p className="text-sm">No inventory data available</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activities & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">Recent Activities</h3>
              <p className="text-xs text-slate-500 mt-1">Latest transactions and updates</p>
            </div>
            <button 
              onClick={handleViewAllActivities}
              className="px-3 py-1.5 text-xs bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors font-medium"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {recentActivities.length > 0 ? (
              recentActivities.slice(0, 4).map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${activity.type === 'purchase' ? 'bg-indigo-100' : 'bg-emerald-100'}`}>
                      {activity.type === 'purchase' ? (
                        <ShoppingCart className="h-4 w-4 text-indigo-600" />
                      ) : (
                        <DollarSign className="h-4 w-4 text-emerald-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                      <p className="text-xs text-slate-500">{new Date(activity.time).toLocaleDateString()} • {new Date(activity.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-emerald-600">{activity.amount}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-400">
                <p className="text-sm">No recent activities</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-soft border border-slate-200 p-5">
          <div className="mb-4">
            <h3 className="text-base font-semibold text-slate-900">Quick Actions</h3>
            <p className="text-xs text-slate-500 mt-1">Common tasks and operations</p>
          </div>
          
          <div className="space-y-2.5">
            <button 
              onClick={handleAddProduct}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium shadow-soft"
            >
              <span className="flex items-center">
                <Package className="h-4 w-4 mr-2" />
                Add Product
              </span>
              <span>→</span>
            </button>
            
            <button 
              onClick={handleCreatePurchase}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
            >
              <span className="flex items-center">
                <ShoppingCart className="h-4 w-4 mr-2 text-slate-600" />
                Create Purchase
              </span>
              <span className="text-slate-400">→</span>
            </button>
            
            <button 
              onClick={handleNewSale}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
            >
              <span className="flex items-center">
                <DollarSign className="h-4 w-4 mr-2 text-slate-600" />
                New Sale
              </span>
              <span className="text-slate-400">→</span>
            </button>
            
            <button 
              onClick={handleDistribute}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium"
            >
              <span className="flex items-center">
                <Truck className="h-4 w-4 mr-2 text-slate-600" />
                Distribute
              </span>
              <span className="text-slate-400">→</span>
            </button>
          </div>

          {/* Quick Stats */}
          <div className="mt-5 pt-4 border-t border-slate-200">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Today's Sales</p>
                <p className="text-lg font-bold text-slate-900">
                  ${typeof stats.todaySales === 'number' ? stats.todaySales.toFixed(2) : '0.00'}
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500">Pending Orders</p>
                <p className="text-lg font-bold text-orange-600">{stats.pendingOrders || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;