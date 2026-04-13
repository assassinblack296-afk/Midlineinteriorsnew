import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Grid3X3, List, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { useProducts, useCategories } from '../../hooks/useProducts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { getCategoryColor } from '../../utils/helpers';
import { cn } from '../../utils/helpers';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const { data: productsData, isLoading } = useProducts({
    page,
    limit: 12,
    category: category || undefined,
    search: search || undefined,
  });

  const { data: categoriesData } = useCategories();

  useEffect(() => {
    document.title = search 
      ? `Search: ${search} | Luxe Interiors`
      : category 
        ? `${category} Designs | Luxe Interiors`
        : 'All Projects | Luxe Interiors';
  }, [search, category]);

  const handleCategoryChange = (cat) => {
    const newParams = new URLSearchParams(searchParams);
    if (cat === category) {
      newParams.delete('category');
    } else {
      newParams.set('category', cat);
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    const searchValue = e.target.search.value;
    if (searchValue) {
      newParams.set('search', searchValue);
    } else {
      newParams.delete('search');
    }
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const handlePageChange = (newPage) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', newPage.toString());
    setSearchParams(newParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const products = productsData?.products || [];
  const pagination = productsData?.pagination;
  const categories = categoriesData || [];

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <section className="pt-32 pb-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-secondary-900 mb-4">
              {search ? `Search: "${search}"` : category ? `${category} Designs` : 'Our Portfolio'}
            </h1>
            <p className="text-secondary-600 max-w-2xl">
              Browse through our collection of completed interior design projects. 
              Get inspired for your own space transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-20 z-30 bg-white border-b border-secondary-200 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary-400" />
                <input
                  type="text"
                  name="search"
                  defaultValue={search}
                  placeholder="Search projects..."
                  className="w-full pl-10 pr-4 py-2 border border-secondary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => {
                      const newParams = new URLSearchParams(searchParams);
                      newParams.delete('search');
                      setSearchParams(newParams);
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-400 hover:text-secondary-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center space-x-2 px-4 py-2 border border-secondary-200 rounded-lg"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
              </button>

              {/* View Mode */}
              <div className="hidden sm:flex items-center border border-secondary-200 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-secondary-400 hover:text-secondary-600'
                  )}
                >
                  <Grid3X3 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={cn(
                    'p-2 transition-colors',
                    viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-secondary-400 hover:text-secondary-600'
                  )}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className={cn(
            'flex flex-wrap gap-2 mt-4',
            showFilters ? 'block' : 'hidden md:flex'
          )}>
            <button
              onClick={() => handleCategoryChange('')}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                !category
                  ? 'bg-primary-600 text-white'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              )}
            >
              All Projects
            </button>
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => handleCategoryChange(cat.name)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors',
                  category === cat.name
                    ? 'bg-primary-600 text-white'
                    : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                )}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12">
        <div className="container-custom">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <LoadingSpinner size="lg" />
            </div>
          ) : products.length > 0 ? (
            <>
              <div className={cn(
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                  : 'space-y-6'
              )}>
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Link to={`/products/${product._id}`} className="group block">
                      <div className={cn(
                        'bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300',
                        viewMode === 'list' && 'flex flex-col md:flex-row'
                      )}>
                        <div className={cn(
                          'relative overflow-hidden',
                          viewMode === 'grid' ? 'aspect-[4/3]' : 'md:w-72 aspect-video md:aspect-auto'
                        )}>
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(product.category)}`}>
                            {product.category}
                          </span>
                        </div>
                        <div className="p-5">
                          <h3 className="text-lg font-serif font-semibold text-secondary-900 mb-2 group-hover:text-primary-600 transition-colors">
                            {product.name}
                          </h3>
                          <p className={cn(
                            'text-secondary-600 text-sm',
                            viewMode === 'grid' && 'line-clamp-2'
                          )}>
                            {product.description}
                          </p>
                          {product.price && (
                            <p className="mt-3 text-primary-600 font-semibold">
                              Starting from ₹{(product.price / 100000).toFixed(2)} Lakh
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {pagination && pagination.pages > 1 && (
                <div className="flex justify-center items-center space-x-2 mt-12">
                  <button
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                    className="px-4 py-2 border border-secondary-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-50 transition-colors"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={cn(
                        'w-10 h-10 rounded-lg font-medium transition-colors',
                        page === pageNum
                          ? 'bg-primary-600 text-white'
                          : 'border border-secondary-200 hover:bg-secondary-50'
                      )}
                    >
                      {pageNum}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === pagination.pages}
                    className="px-4 py-2 border border-secondary-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-secondary-50 transition-colors"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-secondary-400" />
              </div>
              <h3 className="text-xl font-serif font-semibold text-secondary-900 mb-2">
                No projects found
              </h3>
              <p className="text-secondary-600">
                {search 
                  ? `No results for "${search}". Try a different search term.`
                  : category
                    ? `No projects in ${category} category.`
                    : 'No projects available at the moment.'}
              </p>
              {(search || category) && (
                <button
                  onClick={() => setSearchParams({})}
                  className="mt-4 text-primary-600 font-medium hover:text-primary-700"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
