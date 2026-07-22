import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dashboardService, investmentService, transactionService } from '../services/api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [investments, setInvestments] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [overviewData, investmentsData, transactionsData] = await Promise.all([
        dashboardService.getOverview(),
        investmentService.getAll(),
        transactionService.getAll()
      ]);
      setOverview(overviewData);
      setInvestments(investmentsData);
      setTransactions(transactionsData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  const COLORS = ['#667eea', '#764ba2', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const pieData = overview?.investmentsByType 
    ? Object.entries(overview.investmentsByType).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem' }}>Dashboard Overview</h1>

      {/* Portfolio Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Invested</div>
          <div className="stat-value">฿{overview?.portfolio.totalInvested.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Current Value</div>
          <div className="stat-value">฿{overview?.portfolio.currentValue.toLocaleString()}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Profit/Loss</div>
          <div className={`stat-value ${overview?.portfolio.totalProfitLoss >= 0 ? 'stat-positive' : 'stat-negative'}`}>
            ฿{overview?.portfolio.totalProfitLoss.toLocaleString()} ({overview?.portfolio.profitLossPercentage}%)
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Net Cash Flow</div>
          <div className={`stat-value ${overview?.finance.netCashFlow >= 0 ? 'stat-positive' : 'stat-negative'}`}>
            ฿{overview?.finance.netCashFlow.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card">
          <h3 className="card-title">Portfolio Allocation</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" outerRadius={100} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="card-title">Income vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { name: 'Income', amount: overview?.finance.totalIncome || 0 },
              { name: 'Expenses', amount: overview?.finance.totalExpense || 0 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Investments */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 className="card-title" style={{ margin: 0 }}>Recent Investments</h3>
          <Link to="/investments" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>View All</Link>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Current Value</th>
                <th>Profit/Loss</th>
              </tr>
            </thead>
            <tbody>
              {investments.slice(0, 5).map(inv => (
                <tr key={inv._id}>
                  <td>{inv.name}</td>
                  <td>{inv.type}</td>
                  <td>{inv.quantity}</td>
                  <td>฿{(inv.currentPrice * inv.quantity).toLocaleString()}</td>
                  <td className={inv.profitLoss >= 0 ? 'stat-positive' : 'stat-negative'}>
                    ฿{inv.profitLoss.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
