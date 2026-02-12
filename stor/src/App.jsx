import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Layouts
import AuthLayout from './layouts/AuthLayout';
import MainLayout from './layouts/MainLayout';

// Auth Pages - IMPORT FROM AUTH FOLDER
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';

// Error Pages
import Unauthorized from './pages/Unauthorized';

// Main Pages
import Dashboard from './pages/dashboard/Dashboard';
import Products from './pages/products/Products';
import Categories from './pages/categories/Categories';
import Suppliers from './pages/suppliers/Suppliers';
import Warehouses from './pages/warehouses/Warehouses';
import Purchases from './pages/purchases/Purchases';
import Distributions from './pages/distributions/Distributions';
import Stores from './pages/stores/Stores';
import StoreInventory from './pages/store-inventory/StoreInventory';
import Sales from './pages/sales/Sales';
import Agents from './pages/agents/Agents';
import Customers from './pages/customers/Customers';
import Requests from './pages/requests/Requests';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';
import ErrorBoundary from './components/common/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AuthProvider>
          <AppProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: '#10B981',
                    secondary: '#fff',
                  },
                },
                error: {
                  duration: 4000,
                  iconTheme: {
                    primary: '#EF4444',
                    secondary: '#fff',
                  },
                },
              }}
            />
            
            <Routes>
              {/* Public Routes - Auth Layout */}
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
              </Route>

              {/* Error Pages */}
              <Route path="/unauthorized" element={<Unauthorized />} />

              {/* Protected Routes - Main Layout */}
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/products" element={
                  <ProtectedRoute roles={['admin']}>
                    <Products />
                  </ProtectedRoute>
                } />
                <Route path="/categories" element={
                  <ProtectedRoute roles={['admin']}>
                    <Categories />
                  </ProtectedRoute>
                } />
                <Route path="/suppliers" element={
                  <ProtectedRoute roles={['admin']}>
                    <Suppliers />
                  </ProtectedRoute>
                } />
                <Route path="/warehouses" element={
                  <ProtectedRoute roles={['admin', 'warehouse_manager']}>
                    <Warehouses />
                  </ProtectedRoute>
                } />
                <Route path="/purchases" element={
                  <ProtectedRoute roles={['admin', 'warehouse_manager']}>
                    <Purchases />
                  </ProtectedRoute>
                } />
                <Route path="/distributions" element={
                  <ProtectedRoute roles={['admin', 'warehouse_manager']}>
                    <Distributions />
                  </ProtectedRoute>
                } />
                <Route path="/stores" element={
                  <ProtectedRoute roles={['admin']}>
                    <Stores />
                  </ProtectedRoute>
                } />
                <Route path="/store-inventory" element={
                  <ProtectedRoute roles={['admin', 'store_staff']}>
                    <StoreInventory />
                  </ProtectedRoute>
                } />
                <Route path="/sales" element={
                  <ProtectedRoute roles={['admin', 'store_staff']}>
                    <Sales />
                  </ProtectedRoute>
                } />
                <Route path="/agents" element={
                  <ProtectedRoute roles={['admin']}>
                    <Agents />
                  </ProtectedRoute>
                } />
                <Route path="/customers" element={
                  <ProtectedRoute roles={['admin', 'store_staff']}>
                    <Customers />
                  </ProtectedRoute>
                } />
                <Route path="/requests" element={
                  <ProtectedRoute>
                    <Requests />
                  </ProtectedRoute>
                } />
              </Route>

              {/* Redirects */}
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </AppProvider>
        </AuthProvider>
      </Router>
    </ErrorBoundary>
  );
}

export default App;