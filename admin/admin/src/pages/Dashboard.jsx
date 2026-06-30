import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getAllOrders } from '../services/orderService';
import { getCategories, getProducts } from '../services/productService';
import { getUsers } from '../services/userService';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [productsData, setProductsData] = useState({ products: [], totalFromApi: null });
  const [categories, setCategories] = useState([]);
  const [ordersTotal, setOrdersTotal] = useState(0);
  const [usersData, setUsersData] = useState({ users: [], totalUsers: 0 });

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const [productsRes, categoriesRes, ordersRes] = await Promise.all([
          getProducts({ page: 1, limit: 1000 }),
          getCategories(),
          getAllOrders({ page: 1, limit: 1 }),
        ]);

        const usersRes = await getUsers({ page: 1, limit: 10 });

        if (!isMounted) return;

        setProductsData({
          products: productsRes?.products || [],
          totalFromApi: productsRes?.totalProducts,
        });
        setCategories(Array.isArray(categoriesRes) ? categoriesRes : []);
        setOrdersTotal(ordersRes?.totalOrders ?? 0);
        setUsersData({
          users: usersRes?.users || [],
          totalUsers: usersRes?.totalUsers ?? (usersRes?.users || []).length,
        });
      } catch (e) {
        if (!isMounted) return;
        setError(e?.response?.data?.message || e?.message || 'Failed to load dashboard data');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const totalProducts = productsData.totalFromApi ?? productsData.products.length;

  const productsPerCategory = useMemo(() => {
    const counts = new Map();
    for (const p of productsData.products) {
      const name = p?.category?.name || 'Uncategorized';
      counts.set(name, (counts.get(name) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [productsData.products]);

  const stockStatusData = useMemo(() => {
    let inStockCount = 0;
    let outOfStockCount = 0;
    for (const p of productsData.products) {
      if (p?.inStock) inStockCount += 1;
      else outOfStockCount += 1;
    }
    return [
      { name: 'In Stock', value: inStockCount },
      { name: 'Out of Stock', value: outOfStockCount },
    ];
  }, [productsData.products]);

  const totalStockQuantity = useMemo(() => {
    return productsData.products.reduce((sum, p) => sum + (Number(p.stockQuantity) || 0), 0);
  }, [productsData.products]);

  if (loading) {
    return (
      <div className="grid gap-4">
        <div className="card p-6 animate-pulse h-24" />
        <div className="card p-6 animate-pulse h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600">Overall status of products, orders, inventory and categories</p>
        </div>
      </div>

      {error && (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="text-sm text-gray-600">Total Products</div>
          <div className="text-2xl font-bold text-gray-900">{totalProducts}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-600">Total Orders</div>
          <div className="text-2xl font-bold text-gray-900">{ordersTotal}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-600">Total Users</div>
          <div className="text-2xl font-bold text-gray-900">{usersData.totalUsers}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-600">Categories</div>
          <div className="text-2xl font-bold text-gray-900">{categories.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-600">Total Stock Qty</div>
          <div className="text-2xl font-bold text-gray-900">{totalStockQuantity}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-4 lg:col-span-2">
          <h2 className="font-semibold text-gray-900 mb-3">Category Breakdown</h2>
          {productsPerCategory.length === 0 ? (
            <div className="text-sm text-gray-600">No products found.</div>
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={productsPerCategory} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    interval={0}
                    angle={-90}
                    textAnchor="end"
                    height={110}
                  />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" name="Products" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="card p-4 lg:col-span-1">
          <h2 className="font-semibold text-gray-900 mb-3">Stock Status</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Legend />
                <Pie
                  data={stockStatusData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  <Cell fill="var(--chart-3)" />
                  <Cell fill="var(--chart-4)" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="text-xs text-gray-500 mt-2">Shows in-stock vs out-of-stock products</div>
        </div>
      </div>

      <div className="card p-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-900">Latest Users</h2>
          <div className="text-xs text-gray-500">Showing latest 10 users</div>
        </div>

        {usersData.users.length === 0 ? (
          <div className="text-sm text-gray-600">No users found.</div>
        ) : (
          <div className="overflow-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="py-2 pr-4 font-semibold text-gray-700">Name</th>
                  <th className="py-2 pr-4 font-semibold text-gray-700">Email</th>
                  <th className="py-2 pr-4 font-semibold text-gray-700">Login Type</th>
                  <th className="py-2 pr-0 font-semibold text-gray-700">Created</th>
                </tr>
              </thead>
              <tbody>
                {usersData.users.map((u) => (
                  <tr key={u.id} className="border-b border-gray-100">
                    <td className="py-2 pr-4 text-gray-900">{u.name}</td>
                    <td className="py-2 pr-4 text-gray-700">{u.email}</td>
                    <td className="py-2 pr-4 text-gray-700">{u.loginType || '—'}</td>
                    <td className="py-2 pr-0 text-gray-700">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
