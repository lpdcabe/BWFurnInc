import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import ChartCanvas from '../components/ChartCanvas.jsx';
import StockTransactionModal from '../components/StockTransactionModal.jsx';
import { api } from '../services/api.js';

function formatNumber(val) {
  return Number((Number(val) || 0).toFixed(2)).toLocaleString();
}

function formatPeso(val) {
  return `₱${Number((Number(val) || 0).toFixed(2)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [stockModalMode, setStockModalMode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activityFilter, setActivityFilter] = useState('All');

  const loadData = async () => {
    setLoading(true);
    try {
      const [dash, sups, custs] = await Promise.all([
        api.dashboard(),
        api.getSuppliers(),
        api.getCustomers()
      ]);
      setData(dash);
      setSuppliers(sups);
      setCustomers(custs);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const summary = data?.summary || {
    totalProducts: 0,
    totalStock: 0,
    lowStockCount: 0,
    outOfStockCount: 0,
    inStockCount: 0,
    supplierCount: 0
  };

  const products = data?.products || [];

  const totalInventoryValue = useMemo(
    () =>
      products.reduce((sum, p) => {
        const qty = Math.max(0, Number(p.stock) || 0);
        const price = Number(p.price) || 0;
        return sum + qty * price;
      }, 0),
    [products]
  );

  const categoryBreakdown = useMemo(() => {
    const map = new Map();
    products.forEach((p) => {
      const cat = p.category || 'Uncategorized';
      const entry = map.get(cat) || { category: cat, count: 0, stock: 0, value: 0 };
      entry.count += 1;
      const qty = Math.max(0, Number(p.stock) || 0);
      entry.stock += qty;
      entry.value += qty * (Number(p.price) || 0);
      map.set(cat, entry);
    });
    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [products]);

  const filteredActivity = useMemo(() => {
    const list = data?.recentActivity || [];
    if (activityFilter === 'All') return list;
    return list.filter((act) => act.type === activityFilter);
  }, [data, activityFilter]);

  const barData = useMemo(() => {
    const movement = data?.monthlyMovement || [];
    if (movement.length === 0) {
      return {
        labels: ['No Data'],
        datasets: [
          { label: 'Stock In', data: [0], backgroundColor: '#2563eb', borderRadius: 8 },
          { label: 'Stock Out', data: [0], backgroundColor: '#93c5fd', borderRadius: 8 }
        ]
      };
    }
    return {
      labels: movement.map((m) => m.label),
      datasets: [
        {
          label: 'Stock In',
          data: movement.map((m) => m.stockIn),
          backgroundColor: '#2563eb',
          borderRadius: 8
        },
        {
          label: 'Stock Out',
          data: movement.map((m) => m.stockOut),
          backgroundColor: '#93c5fd',
          borderRadius: 8
        }
      ]
    };
  }, [data]);

  const pieData = useMemo(
    () => ({
      labels: ['In Stock', 'Low Stock', 'Out of Stock'],
      datasets: [
        {
          data: [
            summary.inStockCount || 0,
            summary.lowStockCount || 0,
            summary.outOfStockCount || 0
          ],
          backgroundColor: ['#2563eb', '#f59e0b', '#ef4444']
        }
      ]
    }),
    [summary]
  );

  const alertTotal = (summary.lowStockCount || 0) + (summary.outOfStockCount || 0);

  return (
    <Layout title="Dashboard">
      {error && <div className="alert alert-warning">{error}</div>}

      {/* 4 KPI Cards */}
      <div className="row g-3 g-md-4 mt-1">
        <div className="col-lg-3 col-sm-6">
          <div
            className="card dashboard-card interactive-card"
            onClick={() => navigate('/products')}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-couch" />
            <h3>{summary.totalProducts}</h3>
            <p>Total Products</p>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div
            className="card dashboard-card interactive-card"
            onClick={() => navigate('/inventory')}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-boxes" />
            <h3>{formatNumber(summary.totalStock)}</h3>
            <p>Current Stock</p>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div
            className="card dashboard-card interactive-card"
            onClick={() => navigate('/inventory')}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-triangle-exclamation" />
            <h3>{alertTotal}</h3>
            <p>Restock Alerts</p>
          </div>
        </div>
        <div className="col-lg-3 col-sm-6">
          <div
            className="card dashboard-card interactive-card"
            onClick={() => navigate('/reports')}
            role="button"
            tabIndex={0}
          >
            <i className="fas fa-peso-sign" />
            <h3 className="dash-value-sm">{formatPeso(totalInventoryValue)}</h3>
            <p>Inventory Value</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row mt-4 g-4">
        <div className="col-lg-8">
          <div className="card p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0 fw-bold">Monthly Inventory Movement</h5>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={loadData}
                disabled={loading}
              >
                <i className={`fas fa-rotate ${loading ? 'fa-spin' : ''} me-1`} />
                Refresh
              </button>
            </div>
            <ChartCanvas
              type="bar"
              data={barData}
              options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
            />
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card p-4 h-100">
            <h5 className="mb-3 fw-bold">Inventory Status</h5>
            <ChartCanvas
              type="doughnut"
              data={pieData}
              options={{ responsive: true, cutout: '65%' }}
            />
          </div>
        </div>
      </div>

      {/* Wood Group Summary + Recent Stock Activity */}
      <div className="row mt-4 g-4">
        <div className="col-lg-4">
          <div className="card p-4 h-100">
            <h5 className="mb-3 fw-bold">Wood Group Summary</h5>
            <div className="dash-watchlist">
              {categoryBreakdown.map((cat) => {
                const pct = summary.totalProducts
                  ? Math.round((cat.count / summary.totalProducts) * 100)
                  : 0;
                return (
                  <div key={cat.category} className="dash-group-item">
                    <div className="d-flex justify-content-between align-items-baseline mb-1">
                      <span className="dash-alert-name">{cat.category}</span>
                      <span className="fw-bold" style={{ color: '#2563eb', fontSize: '13px' }}>
                        {formatPeso(cat.value)}
                      </span>
                    </div>
                    <div className="dash-progress-track">
                      <div className="dash-progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                    <div className="d-flex justify-content-between mt-1">
                      <span className="dash-alert-meta">{cat.count} items ({pct}%)</span>
                      <span className="dash-alert-meta">{formatNumber(cat.stock)} qty</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card p-4 h-100">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <h5 className="mb-0 fw-bold">Recent Stock Activity</h5>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="dash-mini-tabs">
                  {['All', 'Stock In', 'Stock Out'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`dash-mini-tab ${activityFilter === tab ? 'active' : ''}`}
                      onClick={() => setActivityFilter(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-maroon"
                  onClick={() => setStockModalMode('in')}
                >
                  <i className="fas fa-plus me-1" /> Record
                </button>
              </div>
            </div>

            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Ref No.</th>
                    <th>Product</th>
                    <th>Supplier / Customer</th>
                    <th>Qty</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredActivity.map((act) => (
                    <tr key={act.id}>
                      <td>
                        <span
                          className={`badge ${
                            act.type === 'Stock In' ? 'bg-success' : 'bg-danger'
                          }`}
                        >
                          {act.type}
                        </span>
                      </td>
                      <td>{act.no}</td>
                      <td>{act.product}</td>
                      <td>{act.party}</td>
                      <td>{act.quantity}</td>
                      <td>{act.date}</td>
                      <td>
                        <span className="badge bg-secondary">{act.status}</span>
                      </td>
                    </tr>
                  ))}
                  {filteredActivity.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center text-muted py-4">
                        No {activityFilter === 'All' ? '' : `${activityFilter.toLowerCase()} `}transactions found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <StockTransactionModal
        show={Boolean(stockModalMode)}
        mode={stockModalMode || 'in'}
        products={products}
        suppliers={suppliers}
        customers={customers}
        onClose={() => setStockModalMode(null)}
        onSaved={loadData}
      />
    </Layout>
  );
}
