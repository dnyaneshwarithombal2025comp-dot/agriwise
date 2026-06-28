import { useState } from 'react';
import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';

export default function InventoryManager() {
  const { t } = useLanguage();
  const inventory = useFarmStore((state) => state.inventory);
  const addInventoryItem = useFarmStore((state) => state.addInventoryItem);
  const updateInventoryItem = useFarmStore((state) => state.updateInventoryItem);
  const removeInventoryItem = useFarmStore((state) => state.removeInventoryItem);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Fertilizer',
    quantity: '',
    unit: 'kg',
    pricePerUnit: '',
  });

  const categories = ['Fertilizer', 'Pesticide', 'Seed', 'Other'];
  const units = ['kg', 'L', 'g', 'mL', 'bags', 'liters'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity) return;

    if (editingId) {
      updateInventoryItem(editingId, formData);
      setEditingId(null);
    } else {
      addInventoryItem(formData);
    }
    setFormData({ name: '', category: 'Fertilizer', quantity: '', unit: 'kg', pricePerUnit: '' });
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      unit: item.unit,
      pricePerUnit: item.pricePerUnit || '',
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this item from inventory?')) {
      removeInventoryItem(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', category: 'Fertilizer', quantity: '', unit: 'kg', pricePerUnit: '' });
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 mb-6">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
        <h3 className="text-lg font-bold text-gray-800">📦 {t('inventoryManagement')}</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-sm bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition"
        >
          {showForm ? '✕ Close' : '➕ Add Item'}
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-gray-50 p-3 rounded-lg mb-3 border border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            <input
              type="text"
              placeholder={t('itemName')}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border p-1.5 rounded text-sm"
              required
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="border p-1.5 rounded text-sm"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <input
              type="number"
              step="0.1"
              placeholder={t('stockQuantity')}
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className="border p-1.5 rounded text-sm"
              required
            />
            <select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              className="border p-1.5 rounded text-sm"
            >
              {units.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
            <input
              type="number"
              step="1"
              placeholder={t('pricePerUnit') + ' (₹)'}
              value={formData.pricePerUnit}
              onChange={(e) => setFormData({ ...formData, pricePerUnit: e.target.value })}
              className="border p-1.5 rounded text-sm"
            />
          </div>
          <div className="flex gap-2 mt-2">
            <button type="submit" className="bg-green-600 text-white px-4 py-1 rounded text-sm hover:bg-green-700">
              {editingId ? '💾 Update' : '✅ Add'}
            </button>
            <button type="button" onClick={handleCancel} className="bg-gray-300 text-gray-700 px-4 py-1 rounded text-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Inventory List */}
      {inventory.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">{t('noInventory')}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-2">{t('itemName')}</th>
                <th className="text-left p-2">{t('category')}</th>
                <th className="text-right p-2">{t('stockQuantity')}</th>
                <th className="text-right p-2">{t('pricePerUnit')}</th>
                <th className="text-center p-2">{t('actions')}</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="p-2 font-medium">{item.name}</td>
                  <td className="p-2">{item.category}</td>
                  <td className="p-2 text-right">
                    <span className={item.quantity < 5 ? 'text-red-600 font-bold' : 'text-gray-800'}>
                      {item.quantity} {item.unit}
                      {item.quantity < 5 && ' ⚠️'}
                    </span>
                  </td>
                  <td className="p-2 text-right">₹{item.pricePerUnit || '-'}</td>
                  <td className="p-2 text-center">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-500 hover:text-blue-700 mr-2 text-xs"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-500 hover:text-red-700 text-xs"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-gray-400 mt-2">💡 {t('inventoryNote')}</p>
    </div>
  );
}