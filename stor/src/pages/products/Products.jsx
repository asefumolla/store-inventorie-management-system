import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Filter,
  Package,
  X,
  Eye,
  ZoomIn,
  ZoomOut,
  Download,
  Share2,
  Grid,
  List,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDataService, dummyCategories } from '../../data/dummyData';
import ProductForm from '../../components/forms/ProductForm';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedProductName, setSelectedProductName] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState('grid');
  
  // Refs for horizontal scrolling
  const scrollContainerRef = useRef(null);
  const rowRefs = useRef([]);

  const itemsPerPage = 100; // Load many items for scrolling

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [searchTerm, selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let data;
      if (searchTerm) {
        data = dummyDataService.searchProducts(searchTerm);
      } else {
        data = dummyDataService.getProducts();
      }
      
      if (selectedCategory !== 'all') {
        const category = dummyCategories.find(c => c.name === selectedCategory);
        if (category) {
          data = data.filter(p => p.category === category.id);
        }
      }
      
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    const data = dummyDataService.getCategories();
    setCategories(data.filter(c => c.status === 'active'));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts();
  };

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (product) => {
    if (window.confirm(`Delete product "${product.name}"?`)) {
      try {
        dummyDataService.deleteProduct(product.id);
        toast.success('Product deleted');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const handleViewImage = (image, productName) => {
    setSelectedImage(image);
    setSelectedProductName(productName);
    setZoomLevel(1);
    setIsImageViewerOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseImageViewer = () => {
    setIsImageViewerOpen(false);
    setSelectedImage(null);
    setSelectedProductName('');
    setZoomLevel(1);
    document.body.style.overflow = 'auto';
  };

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleDownloadImage = () => {
    if (selectedImage) {
      const link = document.createElement('a');
      link.href = selectedImage;
      link.download = `${selectedProductName || 'product'}.jpg`;
      link.click();
      toast.success('Image downloaded');
    }
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleSubmitSuccess = () => {
    setIsModalOpen(false);
    fetchProducts();
  };

  // Horizontal scroll functions
  const scrollLeft = (rowIndex) => {
    if (rowRefs.current[rowIndex]) {
      rowRefs.current[rowIndex].scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = (rowIndex) => {
    if (rowRefs.current[rowIndex]) {
      rowRefs.current[rowIndex].scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  const scrollToStart = (rowIndex) => {
    if (rowRefs.current[rowIndex]) {
      rowRefs.current[rowIndex].scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollToEnd = (rowIndex) => {
    if (rowRefs.current[rowIndex]) {
      rowRefs.current[rowIndex].scrollTo({ 
        left: rowRefs.current[rowIndex].scrollWidth, 
        behavior: 'smooth' 
      });
    }
  };

  const categoryOptions = ['all', ...categories.map(c => c.name)];
  const filteredProducts = products;
  
  // Group products into rows of 8 items each for horizontal scrolling
  const itemsPerRow = 8;
  const productRows = [];
  for (let i = 0; i < filteredProducts.length; i += itemsPerRow) {
    productRows.push(filteredProducts.slice(i, i + itemsPerRow));
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Header - WHITE PROFESSIONAL */}
      <div className="flex-none bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Products</h1>
              <p className="text-sm text-slate-600 mt-0.5">Horizontally scrollable rows</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-slate-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'grid' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'list' 
                      ? 'bg-white text-indigo-600 shadow-sm border border-slate-200' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
              <button
                onClick={handleCreate}
                className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-sm transition-all hover:shadow-md"
              >
                <Plus className="h-4 w-4 mr-1.5" />
                Add Product
              </button>
            </div>
          </div>

          {/* Filters - WHITE PROFESSIONAL */}
          <div className="mt-4">
            <form onSubmit={handleSearch} className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products by name or SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none text-sm text-slate-900 placeholder-slate-400"
                />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="pl-9 pr-8 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none appearance-none text-sm text-slate-900 min-w-[160px]"
                >
                  {categoryOptions.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium transition-colors"
              >
                Search
              </button>
              {(searchTerm || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                    fetchProducts();
                  }}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 text-sm transition-colors"
                >
                  Clear
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main Content - SCROLLABLE ROWS */}
      <div className="flex-1 overflow-y-auto bg-slate-50 px-6 py-4">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-3 border-indigo-600 border-t-transparent"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="bg-white rounded-xl p-10 text-center border border-slate-200 shadow-lg max-w-md">
              <Package className="h-16 w-16 mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-600 mb-6">Get started by adding your first product</p>
              <button
                onClick={handleCreate}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm font-medium shadow-lg"
              >
                <Plus className="h-4 w-4 inline mr-2" />
                Add Product
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Quick Stats - Professional Cards */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-indigo-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Products</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{filteredProducts.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-emerald-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Categories</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{categories.length}</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-amber-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Low Stock</p>
                <p className="text-2xl font-bold text-amber-600 mt-1">
                  {filteredProducts.filter(p => p.stock <= p.minStock).length}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border-l-4 border-rose-500 hover:shadow-md transition-shadow">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Value</p>
                <p className="text-2xl font-bold text-rose-600 mt-1">
                  ${filteredProducts.reduce((sum, p) => sum + (p.price * p.stock), 0).toLocaleString()}
                </p>
              </div>
            </div>

            {/* HORIZONTALLY SCROLLABLE ROWS */}
            <div className="space-y-6">
              {productRows.map((row, rowIndex) => (
                <div key={rowIndex} className="relative group">
                  {/* Row Header */}
                  <div className="flex items-center justify-between mb-3 px-1">
                    <h3 className="text-sm font-semibold text-slate-700">
                      <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-md mr-2">
                        Row {rowIndex + 1}
                      </span>
                      <span className="text-slate-600">{row.length} products</span>
                    </h3>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => scrollToStart(rowIndex)}
                        className="p-1.5 bg-white text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-200 shadow-sm"
                        title="Scroll to start"
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => scrollLeft(rowIndex)}
                        className="p-1.5 bg-white text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-200 shadow-sm"
                        title="Scroll left"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => scrollRight(rowIndex)}
                        className="p-1.5 bg-white text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-200 shadow-sm"
                        title="Scroll right"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => scrollToEnd(rowIndex)}
                        className="p-1.5 bg-white text-slate-600 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors border border-slate-200 shadow-sm"
                        title="Scroll to end"
                      >
                        <ChevronsRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Row Container */}
                  <div
                    ref={el => rowRefs.current[rowIndex] = el}
                    className="flex overflow-x-auto gap-4 pb-4 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-slate-100 hover:scrollbar-thumb-slate-400"
                    style={{ 
                      scrollbarWidth: 'thin',
                      WebkitOverflowScrolling: 'touch'
                    }}
                  >
                    {row.map((product) => {
                      const category = dummyCategories.find(c => c.id === product.category);
                      return (
                        <div
                          key={product.id}
                          className="flex-none w-64 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-slate-200 group/card"
                        >
                          {/* Image */}
                          <div 
                            className="relative aspect-square bg-slate-100 cursor-pointer overflow-hidden"
                            onClick={() => product.image && handleViewImage(product.image, product.name)}
                          >
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-300"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="h-12 w-12 text-slate-400" />
                              </div>
                            )}
                            {product.stock <= product.minStock && (
                              <span className="absolute top-2 left-2 px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded-md shadow-sm">
                                Low Stock
                              </span>
                            )}
                            {product.image && (
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-300 flex items-center justify-center">
                                <Eye className="h-8 w-8 text-white opacity-0 group-hover/card:opacity-100 transform scale-0 group-hover/card:scale-100 transition-all duration-300" />
                              </div>
                            )}
                          </div>

                          {/* Info */}
                          <div className="p-4">
                            <div className="flex items-start justify-between gap-2 mb-2">
                              <div className="min-w-0 flex-1">
                                <h3 className="text-base font-semibold text-slate-900 truncate">
                                  {product.name}
                                </h3>
                                <p className="text-xs text-slate-500 truncate mt-0.5">
                                  {category?.name || 'Uncategorized'} • {product.sku}
                                </p>
                              </div>
                              <span className={`px-2 py-1 text-xs font-medium rounded-md shrink-0 ${
                                product.status === 'active'
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}>
                                {product.status === 'active' ? 'Active' : 'Inactive'}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mt-3">
                              <div>
                                <p className="text-xl font-bold text-slate-900">
                                  ${product.price?.toFixed(2)}
                                </p>
                                <p className={`text-xs mt-1 ${
                                  product.stock <= product.minStock 
                                    ? 'text-amber-600 font-medium' 
                                    : 'text-slate-500'
                                }`}>
                                  Stock: {product.stock} {product.unit}
                                </p>
                              </div>
                              <div className="flex gap-1.5">
                                <button
                                  onClick={() => handleEdit(product)}
                                  className="p-2 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-600 hover:text-white transition-colors"
                                  title="Edit"
                                >
                                  <Edit2 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDelete(product)}
                                  className="p-2 bg-rose-50 text-rose-700 rounded-lg hover:bg-rose-600 hover:text-white transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                                {product.image && (
                                  <button
                                    onClick={() => handleViewImage(product.image, product.name)}
                                    className="p-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-700 hover:text-white transition-colors"
                                    title="View Full Screen"
                                  >
                                    <Eye className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Info */}
            <div className="mt-6 flex items-center justify-between bg-white rounded-xl shadow-sm p-4 border border-slate-200">
              <p className="text-sm text-slate-600">
                Showing <span className="font-semibold text-indigo-600">{filteredProducts.length}</span> products in{' '}
                <span className="font-semibold text-indigo-600">{productRows.length}</span> scrollable rows
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full">
                  {itemsPerRow} items per row
                </span>
                <span className="text-xs px-3 py-1.5 bg-indigo-100 text-indigo-800 rounded-full">
                  Scroll horizontally
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Product Modal - Professional */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 py-8">
            <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedProduct ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-slate-500 hover:bg-slate-100 rounded-full p-2 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <ProductForm
                product={selectedProduct}
                categories={categories}
                onSubmitSuccess={handleSubmitSuccess}
                onCancel={() => setIsModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image Viewer - Professional Dark */}
      {isImageViewerOpen && selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-xl flex items-center justify-center"
          onClick={handleCloseImageViewer}
        >
          <div 
            className="relative w-screen h-screen flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-6 bg-gradient-to-b from-slate-900/90 via-slate-900/50 to-transparent">
              <h3 className="text-2xl font-bold text-white truncate max-w-2xl">
                {selectedProductName}
              </h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-800/80 backdrop-blur-sm rounded-xl p-1 border border-slate-700 shadow-lg">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoomLevel <= 0.5}
                    className="p-2.5 text-slate-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors disabled:opacity-50"
                  >
                    <ZoomOut className="h-5 w-5" />
                  </button>
                  <span className="text-white text-sm font-medium min-w-[70px] text-center">
                    {Math.round(zoomLevel * 100)}%
                  </span>
                  <button
                    onClick={handleZoomIn}
                    disabled={zoomLevel >= 3}
                    className="p-2.5 text-slate-300 hover:bg-slate-700 hover:text-white rounded-lg transition-colors disabled:opacity-50"
                  >
                    <ZoomIn className="h-5 w-5" />
                  </button>
                </div>
                <button
                  onClick={handleDownloadImage}
                  className="p-2.5 text-slate-300 hover:bg-slate-700 hover:text-white rounded-xl transition-colors bg-slate-800/80 backdrop-blur-sm border border-slate-700 shadow-lg"
                >
                  <Download className="h-5 w-5" />
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(selectedImage);
                    toast.success('Image URL copied!');
                  }}
                  className="p-2.5 text-slate-300 hover:bg-slate-700 hover:text-white rounded-xl transition-colors bg-slate-800/80 backdrop-blur-sm border border-slate-700 shadow-lg"
                >
                  <Share2 className="h-5 w-5" />
                </button>
                <button
                  onClick={handleCloseImageViewer}
                  className="p-2.5 text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors shadow-lg"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image */}
            <div className="w-full h-full flex items-center justify-center p-8">
              <div 
                className="transition-transform duration-300 ease-out"
                style={{ 
                  transform: `scale(${zoomLevel})`,
                  maxWidth: '100%',
                  maxHeight: '100%'
                }}
              >
                <img
                  src={selectedImage}
                  alt={selectedProductName}
                  className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent">
              <div className="flex justify-between items-center text-slate-400">
                <div className="flex items-center gap-4">
                  <span className="text-sm flex items-center">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
                    Click outside to close
                  </span>
                  <span className="text-sm flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                    Scroll to zoom
                  </span>
                </div>
                <span className="text-sm font-medium text-indigo-400 bg-indigo-950/50 px-3 py-1.5 rounded-full border border-indigo-800/50">
                  Premium Quality
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;