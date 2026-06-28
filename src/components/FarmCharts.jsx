import React from 'react';
import useFarmStore from '../store/farmStore';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function FarmCharts() {
  const plots = useFarmStore((state) => state.plots);
  const calculatePlotWater = useFarmStore((state) => state.calculatePlotWater);
  const calculateProfit = useFarmStore((state) => state.calculateProfit);
  const calculateRevenue = useFarmStore((state) => state.calculateRevenue);
  const calculateInputCost = useFarmStore((state) => state.calculateInputCost);
  const calculateElectricityCost = useFarmStore((state) => state.calculateElectricityCost);

  if (plots.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500 mb-6">
        📊 Add some plots to see charts and analytics.
      </div>
    );
  }

  // ----- Aggregate data by crop -----
  const cropMap = new Map();
  plots.forEach(plot => {
    const cropName = plot.crop;
    const water = calculatePlotWater(plot);
    const profit = calculateProfit(plot);
    const revenue = calculateRevenue(plot);
    const inputCost = calculateInputCost(plot);
    const waterCost = calculateElectricityCost(plot);

    if (cropMap.has(cropName)) {
      const existing = cropMap.get(cropName);
      cropMap.set(cropName, {
        crop: cropName,
        water: existing.water + water,
        profit: existing.profit + profit,
        revenue: existing.revenue + revenue,
        inputCost: existing.inputCost + inputCost,
        waterCost: existing.waterCost + waterCost,
        count: existing.count + 1
      });
    } else {
      cropMap.set(cropName, {
        crop: cropName,
        water: water,
        profit: profit,
        revenue: revenue,
        inputCost: inputCost,
        waterCost: waterCost,
        count: 1
      });
    }
  });

  const cropData = Array.from(cropMap.values());

  // ----- Colors for charts -----
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#d0ed57'];

  // ----- Format currency -----
  const formatCurrency = (value) => `₹${value.toLocaleString()}`;

  // ----- Custom tooltip -----
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 shadow-lg rounded border border-gray-200">
          <p className="font-bold text-gray-700">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      {/* ----- Chart 1: Water Usage per Crop (Bar Chart) ----- */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
          💧 Water Usage per Crop (L/day)
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={cropData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="crop" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="water" fill="#3b82f6" name="Water (L/day)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ----- Chart 2: Profit per Crop (Bar Chart) ----- */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
          📈 Profit per Crop (₹)
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={cropData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="crop" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="profit" fill="#22c55e" name="Profit (₹)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ----- Chart 3: Cost Breakdown (Pie Chart) ----- */}
      <div className="bg-white rounded-xl shadow-md p-4 lg:col-span-2">
        <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
          🧾 Total Cost Breakdown (All Crops)
        </h3>
        <div className="flex flex-wrap justify-center items-center">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Input Cost (Seeds/Fertilizer)', value: cropData.reduce((sum, c) => sum + c.inputCost, 0) },
                  { name: 'Water Cost (Electricity)', value: cropData.reduce((sum, c) => sum + c.waterCost, 0) }
                ]}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {cropData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center text-sm text-gray-500 mt-2">
          💡 <span className="font-medium">Water Cost</span> is the electricity spent on pumping. Switching to <span className="font-medium">Drip</span> irrigation can reduce this significantly!
        </div>
      </div>
    </div>
  );
}