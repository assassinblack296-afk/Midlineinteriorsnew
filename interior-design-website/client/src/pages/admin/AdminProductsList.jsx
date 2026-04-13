import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff,
  Filter,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X
} from 'lucide-react';
import { useProducts, useDeleteProduct, useToggleProductStatus } from '../../hooks/useProducts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Button from '../../components/common/Button';
import { formatDate, getCategoryColor } from '../../utils/helpers';
import { cn } from '../../utils/helpers';
import toast from 'react-hot-toast';

export default function AdminProductsList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const { data: productsData, isLoading } = useProducts({
    page,
    limit: 10,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    category: categoryFilter || undefined,
    search: searchTerm || undefined,
  });

  const deleteMutation = useDeleteProduct();
  const toggleMutation = useToggleProductStatus();

  const products = productsData?.products || [];
  const categories = productsData?.categories || [];
  const pagination = productsData?.pagination;

  const handleDelete = async (id) => {
    await deleteMutation.mutateAsync(id);
    setDeleteConfirm(null);
  };

  const handleToggleStatus = async (id) => {
    await toggleMutation.mutateAsync(id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-secondary-900">Products</h1>
          <p className="text-secondary-500 mt-1">Manage your interior design portfolio</p>
        </div>
        <Button
          onClick={() => navigate('/admin/products/new')}
          variant="primary"
          className="flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-card">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="draft">Draft</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Product</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Featured</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Created</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-secondary-100">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-secondary-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <p className="font-medium text-secondary-900">{product.name}</p>
                            <p className="text-xs text-secondary-500">{product.images.length} images</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-secondary-700">
                        {product.price ? `₹${(product.price / 100000).toFixed(2)}L` : '-'}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(product._id)}
                          className={cn(
                            'px-3 py-1 rounded-full text-xs font-medium transition-colors',
                            product.status === 'active'
                              ? 'bg-green-100 text-green-700 hover:bg-green-200'
                              : product.status === 'inactive'
                                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          )}
                        >
                          {product.status}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        {product.featured ? (
                          <span className="px-3 py-1 bg-accent-gold/20 text-accent-gold rounded-full text-xs">
                            Featured
                          </span>
                        ) : (
                          <span className="text-secondary-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-secondary-500">
                        {formatDate(product.createdAt)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => navigate(`/products/${product._id}`)}
                            className="p-2 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                            className="p-2 text-secondary-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(product)}
                            className="p-2 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-secondary-100">
                <p className="text-sm text-secondary-500">
                  Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, pagination.total)} of {pagination.total} products
                </p>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="p-2 border border-secondary-200 rounded-lg disabled:opacity-50 hover:bg-secondary-50"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-sm text-secondary-600">
                    Page {page} of {pagination.pages}
                  </span>
                  <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === pagination.pages}
                    className="p-2 border border-secondary-200 rounded-lg disabled:opacity-50 hover:bg-secondary-50"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-secondary-400" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 mb-2">No products found</h3>
            <p className="text-secondary-500 mb-4">
              {searchTerm || statusFilter !== 'all' || categoryFilter
                ? 'Try adjusting your filters'
                : 'Start by adding your first product'}
            </p>
            {(searchTerm || statusFilter !== 'all' || categoryFilter) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setCategoryFilter('');
                }}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-md w-full"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-secondary-900">Delete Product</h3>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="p-1 hover:bg-secondary-100 rounded-lg"
              >
                <X className="w-5 h-5 text-secondary-500" />
              </button>
            </div>
            <p className="text-secondary-600 mb-6">
              Are you sure you want to delete "{deleteConfirm.name}"? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <Button
                variant="ghost"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={() => handleDelete(deleteConfirm._id)}
                isLoading={deleteMutation.isLoading}
              >
                Delete
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
