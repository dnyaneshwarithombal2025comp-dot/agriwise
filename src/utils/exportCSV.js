// src/utils/exportCSV.js

export const exportCSV = (plots, tasks, getFarmSummary) => {
  const summary = getFarmSummary();
  if (!summary || plots.length === 0) {
    alert('No data to export. Add some plots first.');
    return;
  }

  // Prepare rows
  const rows = [];
  const header = [
    'Plot ID',
    'Crop',
    'Acres',
    'Season',
    'Soil',
    'Irrigation',
    'Growth Stage',
    'Water (L/day)',
    'Pump (hrs/day)',
    'Electricity Cost (₹/day)',
    'Yield (kg)',
    'Revenue (₹)',
    'Input Cost (₹)',
    'Water Cost (₹)',
    'Log Cost (₹)',
    'Total Expense (₹)',
    'Profit (₹)',
    'Activities'
  ];
  rows.push(header);

  plots.forEach(plot => {
    const water = summary.crops.find(c => c.crop === plot.crop)?.water || 0;
    const cost = summary.crops.find(c => c.crop === plot.crop)?.cost || 0;
    const revenue = summary.crops.find(c => c.crop === plot.crop)?.revenue || 0;
    const totalExpense = summary.crops.find(c => c.crop === plot.crop)?.totalExpense || 0;
    const profit = summary.crops.find(c => c.crop === plot.crop)?.profit || 0;
    const inputCost = totalExpense - cost - (plot.logs?.reduce((s, l) => s + (l.cost || 0), 0) || 0);
    const waterCost = cost;
    const logCost = plot.logs?.reduce((s, l) => s + (l.cost || 0), 0) || 0;

    const activities = plot.logs?.map(l => `${l.type} (₹${l.cost || 0})`).join('; ') || 'None';

    rows.push([
      plot.id,
      plot.crop,
      plot.acres,
      plot.season,
      plot.soilType,
      plot.irrigationMethod,
      plot.growthStage,
      water,
      plot.acres * 0.5, // approximate pump hours
      cost,
      plot.acres * 1000, // approximate yield
      revenue,
      inputCost,
      waterCost,
      logCost,
      totalExpense,
      profit,
      activities
    ]);
  });

  // Add summary rows
  rows.push([]);
  rows.push(['=== FARM SUMMARY ===']);
  rows.push(['Total Plots', summary.plotCount]);
  rows.push(['Total Water (L/day)', summary.totalWater]);
  rows.push(['Total Cost (₹/day)', summary.totalCost]);
  rows.push(['Total Revenue (₹)', summary.totalRevenue]);
  rows.push(['Total Farm Investment (₹)', summary.totalFarmExpense]);
  rows.push(['Net Profit (₹)', summary.totalProfit]);
  rows.push(['Generated On', summary.generatedOn]);

  // Convert to CSV
  const csvContent = rows.map(row => 
    row.map(cell => {
      if (typeof cell === 'string' && cell.includes(',')) {
        return `"${cell}"`;
      }
      return cell;
    }).join(',')
  ).join('\n');

  // Download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `AgriWise_Export_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};