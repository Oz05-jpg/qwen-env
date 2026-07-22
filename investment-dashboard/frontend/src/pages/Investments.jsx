import { useState, useEffect } from 'react';
import { investmentService } from '../services/api';

const Investments = () => {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'stock',
    quantity: '',
    purchasePrice: '',
    currentPrice: '',
    notes: ''
  });

  useEffect(() => {
    loadInvestments();
  }, []);

  const loadInvestments = async () => {
    try {
      const data = await investmentService.getAll();
      setInvestments(data);
    } catch (error) {
      console.error('Error loading investments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await investmentService.create({
        ...formData,
        quantity: Number(formData.quantity),
        purchasePrice: Number(formData.purchasePrice),
        currentPrice: Number(formData.currentPrice)
      });
      loadInvestments();
      setShowForm(false);
      setFormData({ name: '', type: 'stock', quantity: '', purchasePrice: '', currentPrice: '', notes: '' });
    } catch (error) {
      console.error('Error creating investment:', error);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this investment?')) {
      try {
        await investmentService.delete(id);
        loadInvestments();
      } catch (error) {
        console.error('Error deleting investment:', error);
      }
    }
  };

  if (loading) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Investment Portfolio</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Investment'}
        </button>
      </div>

      {showForm && (
        <div className="card mb-2">
          <h3 className="card-title">Add New Investment</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select
                className="form-input"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="stock">Stock</option>
                <option value="bond">Bond</option>
                <option value="crypto">Crypto</option>
                <option value="fund">Fund</option>
                <option value="real_estate">Real Estate</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Quantity</label>
              <input
                type="number"
                className="form-input"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Purchase Price</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Current Price</label>
              <input
                type="number"
                step="0.01"
                className="form-input"
                value={formData.currentPrice}
                onChange={(e) => setFormData({ ...formData, currentPrice: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                className="form-input"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows="3"
              />
            </div>
            <button type="submit" className="btn btn-primary">Add Investment</button>
          </form>
        </div>
      )}

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>Purchase Price</th>
                <th>Current Price</th>
                <th>Value</th>
                <th>Profit/Loss</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {investments.map(inv => (
                <tr key={inv._id}>
                  <td>{inv.name}</td>
                  <td>{inv.type}</td>
                  <td>{inv.quantity}</td>
                  <td>฿{inv.purchasePrice.toLocaleString()}</td>
                  <td>฿{inv.currentPrice.toLocaleString()}</td>
                  <td>฿{(inv.currentPrice * inv.quantity).toLocaleString()}</td>
                  <td className={inv.profitLoss >= 0 ? 'stat-positive' : 'stat-negative'}>
                    ฿{inv.profitLoss.toLocaleString()} ({inv.profitLossPercentage.toFixed(2)}%)
                  </td>
                  <td>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '0.5rem', fontSize: '0.8rem' }}
                      onClick={() => handleDelete(inv._id)}
                    >
                      Delete
                    </button>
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

export default Investments;
