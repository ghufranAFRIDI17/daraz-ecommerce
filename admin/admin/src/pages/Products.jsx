import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createProduct, deleteProduct, getCategories, getProducts, updateProduct } from '../services/productService';
import SmartImage from '../components/SmartImage';

const emptyForm = {
  title: '',
  image: '',
  price: '',
  category: '',
  rating: '',
  description: '',
  inStock: true,
  stockQuantity: '',
};

function normalizeNumber(value) {
  if (value === '' || value === null || value === undefined) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

export default function Products() {
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);

  const [page, setPage] = useState(1);
  const limit = 20;
  const [serverSearch, setServerSearch] = useState('');

  const sentinelRef = useRef(null);

  const [search, setSearch] = useState('');

  const [mode, setMode] = useState('create'); // create | edit
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const loadPage = async ({ nextPage = 1, searchTerm = serverSearch, append = false } = {}) => {
    const isFirstPage = nextPage === 1;

    if (isFirstPage) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    setError('');

    try {
      const prodRes = await getProducts({ page: nextPage, limit, search: searchTerm });

      const incoming = prodRes?.products || [];
      setProducts((prev) => (append ? [...prev, ...incoming] : incoming));
      setTotalProducts((prevTotal) => prodRes?.totalProducts ?? prevTotal);
      setPage(nextPage);
      setServerSearch(searchTerm);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load products');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const loadInitial = async () => {
    setLoading(true);
    setError('');
    try {
      const cats = await getCategories();
      setCategories(Array.isArray(cats) ? cats : []);
      setProducts([]);
      setTotalProducts(0);
      await loadPage({ nextPage: 1, searchTerm: '' , append: false });
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load products');
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitial();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const title = String(p.title || '').toLowerCase();
      const cat = String(p?.category?.name || '').toLowerCase();
      return title.includes(q) || cat.includes(q);
    });
  }, [products, search]);

  const beginCreate = () => {
    setMode('create');
    setEditingId(null);
    setForm(emptyForm);
  };

  const beginEdit = (product) => {
    setMode('edit');
    setEditingId(product._id);
    setForm({
      title: product.title || '',
      image: product.image || '',
      price: product.price ?? '',
      category: product?.category?._id || '',
      rating: product.rating ?? '',
      description: product.description || '',
      inStock: Boolean(product.inStock),
      stockQuantity: product.stockQuantity ?? '',
    });
  };

  const handleDelete = async (product) => {
    const ok = window.confirm(`Delete product "${product.title}"?`);
    if (!ok) return;

    try {
      await deleteProduct(product._id);
      if (editingId === product._id) beginCreate();
      await loadPage({ nextPage: 1, searchTerm: serverSearch, append: false });
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || 'Failed to delete product');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim()) return setError('Title is required');
    if (!form.image.trim()) return setError('Image URL is required');
    if (!form.description.trim()) return setError('Description is required');
    if (!form.category) return setError('Category is required');

    const payload = {
      title: form.title.trim(),
      image: form.image.trim(),
      description: form.description.trim(),
      category: form.category,
      price: normalizeNumber(form.price) ?? 0,
      stockQuantity: normalizeNumber(form.stockQuantity) ?? 0,
      inStock: Boolean(form.inStock),
    };

    const rating = normalizeNumber(form.rating);
    if (rating !== undefined) payload.rating = rating;

    setSaving(true);
    try {
      if (mode === 'edit' && editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }
      await loadPage({ nextPage: 1, searchTerm: serverSearch, append: false });
      beginCreate();
    } catch (e2) {
      setError(e2?.response?.data?.message || e2?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const canLoadMore = products.length < totalProducts;

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    if (loading || loadingMore) return;
    if (!canLoadMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (!first?.isIntersecting) return;
        if (loadingMore) return;
        if (!canLoadMore) return;

        loadPage({ nextPage: page + 1, searchTerm: serverSearch, append: true });
      },
      { root: null, rootMargin: '200px 0px', threshold: 0 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [canLoadMore, loading, loadingMore, page, serverSearch]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-sm text-gray-600">Search, add, edit, and delete products</p>
        </div>
        <div className="text-sm text-gray-700">
          Total: <span className="font-semibold">{totalProducts}</span>
        </div>
      </div>

      {error && (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* List */}
        <div className="card p-4 lg:col-span-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
            <div className="flex flex-col sm:flex-row gap-2 sm:items-center w-full">
              <input
                className="input-field"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by product title or category…"
              />
              <button
                type="button"
                className="btn-outline"
                onClick={() => loadPage({ nextPage: 1, searchTerm: search.trim(), append: false })}
                disabled={loading || loadingMore}
              >
                Search
              </button>
              <button type="button" className="btn-outline" onClick={() => {
                setSearch('');
                loadPage({ nextPage: 1, searchTerm: '', append: false });
              }} disabled={loading || loadingMore}>
                Clear
              </button>
            </div>
          </div>

          {loading ? (
            <div className="text-sm text-gray-600">Loading…</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-sm text-gray-600">No products found.</div>
          ) : (
            <>
              {/* Mobile cards */}
              <div className="space-y-3 sm:hidden">
                {filteredProducts.map((p) => (
                  <div key={p._id} className="border border-gray-200 rounded-sm p-3 bg-white">
                    <div className="flex items-start gap-3">
                      <SmartImage
                        src={String(p.image || '')}
                        alt={p.title || 'Product image'}
                        className="w-12 h-12 rounded-sm object-cover border border-gray-200 bg-gray-100 flex-none"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-gray-900 truncate">{p.title}</div>
                        <div className="text-sm text-gray-600 mt-1">{p?.category?.name || '—'}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700 mt-2 flex items-center justify-between">
                      <span>Rs. {Number(p.price || 0).toLocaleString()}</span>
                      <span>Qty: {Number(p.stockQuantity || 0)}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button type="button" className="btn-outline flex-1" onClick={() => beginEdit(p)}>
                        Edit
                      </button>
                      <button type="button" className="btn-outline flex-1" onClick={() => handleDelete(p)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden sm:block overflow-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="text-left border-b border-gray-200">
                      <th className="py-2 pr-4 font-semibold text-gray-700">Image</th>
                      <th className="py-2 pr-4 font-semibold text-gray-700">Title</th>
                      <th className="py-2 pr-4 font-semibold text-gray-700">Category</th>
                      <th className="py-2 pr-4 font-semibold text-gray-700">Price</th>
                      <th className="py-2 pr-4 font-semibold text-gray-700">Stock Qty</th>
                      <th className="py-2 pr-0 font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((p) => (
                      <tr key={p._id} className="border-b border-gray-100">
                        <td className="py-2 pr-4">
                          <SmartImage
                            src={String(p.image || '')}
                            alt={p.title || 'Product image'}
                            className="w-10 h-10 rounded-sm object-cover border border-gray-200 bg-gray-100"
                          />
                        </td>
                        <td className="py-2 pr-4 text-gray-900">{p.title}</td>
                        <td className="py-2 pr-4 text-gray-700">{p?.category?.name || '—'}</td>
                        <td className="py-2 pr-4 text-gray-700">Rs. {Number(p.price || 0).toLocaleString()}</td>
                        <td className="py-2 pr-4 text-gray-700">{Number(p.stockQuantity || 0)}</td>
                        <td className="py-2 pr-0">
                          <div className="flex gap-2">
                            <button type="button" className="btn-outline py-1 px-3 text-sm" onClick={() => beginEdit(p)}>
                              Edit
                            </button>
                            <button type="button" className="btn-outline py-1 px-3 text-sm" onClick={() => handleDelete(p)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  Showing <span className="font-semibold">{products.length}</span> of{' '}
                  <span className="font-semibold">{totalProducts}</span>
                </div>
                <div className="text-xs text-gray-500">
                  {loadingMore ? 'Loading more…' : canLoadMore ? 'Scroll to load more' : 'All loaded'}
                </div>
              </div>

              {/* Infinite scroll sentinel */}
              <div ref={sentinelRef} className="h-1" />
            </>
          )}
        </div>

        {/* Form */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">
              {mode === 'edit' ? 'Edit Product' : 'Add New Product'}
            </h2>
            {mode === 'edit' && (
              <button type="button" className="btn-outline py-1 px-3 text-sm" onClick={beginCreate}>
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input className="input-field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
              <input className="input-field" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input
                  className="input-field"
                  type="number"
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock Qty</label>
                <input
                  className="input-field"
                  type="number"
                  min="0"
                  value={form.stockQuantity}
                  onChange={(e) => setForm({ ...form, stockQuantity: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="input-field"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating (optional)</label>
              <input
                className="input-field"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                className="input-field"
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={form.inStock}
                onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
              />
              In Stock
            </label>

            <div className="flex gap-2">
              <button type="submit" className="btn-primary flex-1" disabled={saving}>
                {saving ? 'Saving…' : mode === 'edit' ? 'Update Product' : 'Add Product'}
              </button>
              <button type="button" className="btn-outline" onClick={beginCreate} disabled={saving}>
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
