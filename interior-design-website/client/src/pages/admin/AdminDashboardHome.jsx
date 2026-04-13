import { motion } from 'framer-motion';
import { Package, Eye, Heart, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useProducts } from '../../hooks/useProducts';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatDate } from '../../utils/helpers';

const statsCards = [
  { name: 'Total Products', icon: Package, key: 'total', color: 'bg-blue-500' },
  { name: 'Active Products', icon: Eye, key: 'active', color: 'bg-green-500' },
  { name: 'Featured', icon: Heart, key: 'featured', color: 'bg-pink-500' },
  { name: 'Categories', icon: TrendingUp, key: 'categories', color: 'bg-purple-500' },
];

export default function AdminDashboardHome() {
  const navigate = useNavigate();
  const { data: productsData, isLoading } = useProducts({ limit: 100 });
  
  const products = productsData?.products || [];
  const categories = productsData?.categories || [];

  // Calculate stats
  const stats = {
    total: products.length,
    active: products.filter(p => p.status === 'active').length,
    featured: products.filter(p => p.featured).length,
    categories: categories.length,
  };

  // Recent products
  const recentProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-serif font-bold text-secondary-900">Dashboard</h1>
        <p className="text-secondary-500 mt-1">Overview of your interior design portfolio</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-card"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-secondary-500">{card.name}</p>
                <p className="text-3xl font-bold text-secondary-900 mt-1">
                  {stats[card.key]}
                </p>
              </div>
              <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="p-6 border-b border-secondary-100 flex items-center justify-between">
          <h2 className="text-lg font-serif font-semibold text-secondary-900">Recent Projects</h2>
          <button
            onClick={() => navigate('/admin/products')}
            className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
          >
            View All
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Project</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-secondary-500 uppercase">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary-100">
              {recentProducts.map((product) => (
                <tr
                  key={product._id}
                  onClick={() => navigate(`/admin/products/edit/${product._id}`)}
                  className="hover:bg-secondary-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="font-medium text-secondary-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      product.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : product.status === 'inactive'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-secondary-500">
                    {formatDate(product.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {recentProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-secondary-500">No projects yet. Create your first project!</p>
            <button
              onClick={() => navigate('/admin/products/new')}
              className="mt-4 text-primary-600 hover:text-primary-700 font-medium"
            >
              Add Product
            </button>
          </div>
        )}
      </div>

      {/* Categories Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card p-6">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-4">
            Projects by Category
          </h2>
          <div className="space-y-3">
            {categories.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between">
                <span className="text-secondary-700">{cat.name}</span>
                <div className="flex items-center space-x-3">
                  <div className="w-32 h-2 bg-secondary-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full"
                      style={{ width: `${(cat.count / (stats.total || 1)) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-secondary-500 w-8">{cat.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-6">
          <h2 className="text-lg font-serif font-semibold text-secondary-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/admin/products/new')}
              className="p-4 bg-primary-50 rounded-xl text-center hover:bg-primary-100 transition-colors"
            >
              <Package className="w-8 h-8 text-primary-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-secondary-900">Add Project</span>
            </button>
            <button
              onClick={() => navigate('/admin/products')}
              className="p-4 bg-secondary-50 rounded-xl text-center hover:bg-secondary-100 transition-colors"
            >
              <Eye className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
              <span className="text-sm font-medium text-secondary-900">View All</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
