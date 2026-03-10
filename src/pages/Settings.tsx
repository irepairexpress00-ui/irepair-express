import React, { useState } from 'react';
import { Save, Store, DollarSign, Bell, ShieldCheck, Database, Server } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { formatCurrency } from '../lib/utils';

export default function Settings() {
  const { settings, updateSettings } = useAppContext();
  const [formData, setFormData] = useState(settings);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
                type === 'number' ? Number(value) : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSave = () => {
    updateSettings(formData);
    alert('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-gray-400 mt-1">Configure your repair shop</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium flex items-center gap-2 transition-colors"
        >
          <Save className="w-5 h-5" /> Save Changes
        </button>
      </div>

      {/* Shop Information */}
      <div className="bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#0a0f1c]">
          <Store className="w-5 h-5 text-blue-500" />
          <h2 className="text-lg font-semibold text-white">Shop Information</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2 space-y-2">
            <label className="text-sm font-medium text-gray-300">Shop Name</label>
            <input 
              type="text" 
              name="shopName"
              value={formData.shopName}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Phone</label>
            <input 
              type="text" 
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Email</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="col-span-2 space-y-2">
            <label className="text-sm font-medium text-gray-300">Address</label>
            <input 
              type="text" 
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Working Hours</label>
            <input 
              type="text" 
              name="workingHours"
              value={formData.workingHours}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Logo URL</label>
            <input 
              type="text" 
              name="logoUrl"
              value={formData.logoUrl}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
        </div>
      </div>

      {/* Financial Settings */}
      <div className="bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#0a0f1c]">
          <DollarSign className="w-5 h-5 text-green-500" />
          <h2 className="text-lg font-semibold text-white">Financial Settings</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Currency</label>
            <select 
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="USD">USD — US Dollar ($)</option>
              <option value="CAD">CAD — Canadian Dollar ($)</option>
              <option value="EUR">EUR — Euro (€)</option>
              <option value="GBP">GBP — British Pound (£)</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Tax Rate (%)</label>
            <input 
              type="number" 
              name="taxRate"
              value={formData.taxRate}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Invoice Prefix</label>
            <input 
              type="text" 
              name="invoicePrefix"
              value={formData.invoicePrefix}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300">Warranty Period (days)</label>
            <input 
              type="number" 
              name="warrantyPeriod"
              value={formData.warrantyPeriod}
              onChange={handleChange}
              className="w-full bg-[#0a0f1c] border border-gray-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-blue-500" 
            />
          </div>
          <div className="col-span-2 bg-[#0a0f1c] p-4 rounded-xl border border-gray-800 text-sm text-gray-400">
            Preview: <span className="text-white font-medium">{formatCurrency(1000, formData.currency)}</span> • Invoice: <span className="text-white font-medium">{formData.invoicePrefix}-00001</span> • Warranty: <span className="text-white font-medium">{formData.warrantyPeriod} days</span>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#0a0f1c]">
          <Bell className="w-5 h-5 text-purple-500" />
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-xl border border-gray-800">
            <div>
              <h3 className="text-white font-medium">SMS Notifications</h3>
              <p className="text-sm text-gray-400 mt-1">Send SMS updates to customers when repair status changes</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                name="smsNotifications"
                checked={formData.smsNotifications}
                onChange={handleChange}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#0a0f1c] rounded-xl border border-gray-800">
            <div>
              <h3 className="text-white font-medium">WhatsApp Notifications</h3>
              <p className="text-sm text-gray-400 mt-1">Send WhatsApp messages for repair updates and reminders</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                name="whatsappNotifications"
                checked={formData.whatsappNotifications}
                onChange={handleChange}
                className="sr-only peer" 
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center gap-3 bg-[#0a0f1c]">
          <Server className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-semibold text-white">System</h2>
        </div>
        <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#0a0f1c] p-4 rounded-xl border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Version</p>
            <p className="text-white font-bold">1.0.0</p>
          </div>
          <div className="bg-[#0a0f1c] p-4 rounded-xl border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Platform</p>
            <p className="text-white font-bold">iRepair Express</p>
          </div>
          <div className="bg-[#0a0f1c] p-4 rounded-xl border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Database</p>
            <p className="text-white font-bold">Cloud DB</p>
          </div>
          <div className="bg-[#0a0f1c] p-4 rounded-xl border border-gray-800 text-center">
            <p className="text-xs text-gray-500 mb-1">Status</p>
            <div className="text-green-400 font-bold flex items-center justify-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-500"></div> Online
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
