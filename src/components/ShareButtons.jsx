import useFarmStore from '../store/farmStore';
import { useLanguage } from '../context/LanguageContext';
import { exportCSV } from '../utils/exportCSV';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ShareButtons() {
  const getFarmSummary = useFarmStore((state) => state.getFarmSummary);
  const plots = useFarmStore((state) => state.plots);
  const tasks = useFarmStore((state) => state.tasks);
  const farmName = useFarmStore((state) => state.farmName);
  const { t } = useLanguage();
  const summary = getFarmSummary();

  if (!summary || summary.plotCount === 0) {
    return null;
  }

  const handleWhatsApp = () => {
    try {
      const { crops, totalWater, totalCost, totalRevenue, totalProfit, plotCount } = summary;
      let message = `🏡 *${farmName}*\n\n`;
      message += '🌾 *AgriWise Farm Report* 🌾\n\n';
      message += `📅 Generated: ${new Date().toLocaleString()}\n`;
      message += `📊 Total Plots: ${plotCount}\n`;
      message += `💧 Total Water: ${totalWater.toLocaleString()} L/day\n`;
      message += `💰 Total Cost: ₹${totalCost.toLocaleString()}/day\n`;
      message += `📈 Total Revenue: ₹${totalRevenue.toLocaleString()}\n`;
      message += `✅ Total Profit: ₹${totalProfit.toLocaleString()}\n\n`;

      message += '📋 *Crop Details:*\n';
      crops.forEach(c => {
        message += `- ${c.crop} (${c.acres} acres): ${c.water.toLocaleString()} L/day, ₹${c.cost}/day, Profit ₹${c.profit}\n`;
      });

      const pendingTasks = tasks.filter(t => !t.done);
      if (pendingTasks.length > 0) {
        message += '\n📝 *Today\'s Pending Tasks:*\n';
        pendingTasks.forEach(t => {
          message += `- ${t.text} ${t.crop ? `(${t.crop})` : ''}\n`;
        });
      }

      message += '\n🌱 *AgriWise - Smart Farming*';

      const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
    } catch (error) {
      console.error('WhatsApp Error:', error);
      alert('Error sharing on WhatsApp.');
    }
  };

  const handleCSV = () => {
    exportCSV(plots, tasks, getFarmSummary);
  };

  const handlePDF = () => {
    try {
      const {
        crops = [],
        totalWater = 0,
        totalCost = 0,
        totalRevenue = 0,
        totalProfit = 0,
        totalFarmExpense = 0,
        plotCount = 0,
        generatedOn = new Date().toLocaleString()
      } = summary;

      const validCrops = crops.filter(c => c && typeof c === 'object' && c.crop);
      if (validCrops.length === 0) {
        alert('No crop data to generate PDF.');
        return;
      }

      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();

      const centerText = (text, y, fontSize = 16) => {
        doc.setFontSize(fontSize);
        const textWidth = doc.getStringUnitWidth(text) * fontSize / 72 * 25.4;
        const x = (pageWidth - textWidth) / 2;
        doc.text(text, x, y);
      };

      // Header
      doc.setFillColor(34, 197, 94);
      doc.rect(0, 0, pageWidth, 10, 'F');
      
      // Farm Name + Title
      doc.setFontSize(16);
      doc.setTextColor(34, 197, 94);
      centerText(`🏡 ${farmName}`, 20, 16);
      
      doc.setFontSize(20);
      centerText('🌾 AgriWise', 28, 20);
      
      doc.setFontSize(12);
      doc.setTextColor(100);
      centerText('Smart Farm Report', 36, 12);
      
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      centerText('Generated: ' + generatedOn, 44, 10);
      centerText('Total Plots: ' + plotCount, 52, 10);

      // Table
      const tableHeaders = ['Crop', 'Acres', 'Water (L/day)', 'Cost (₹/day)', 'Revenue (₹)', 'Profit (₹)'];
      const tableRows = validCrops.map(c => {
        const cropName = String(c.crop || 'Unknown');
        const acres = Math.round(Number(c.acres) || 0);
        const water = Math.round(Number(c.water) || 0);
        const cost = Math.round(Number(c.cost) || 0);
        const revenue = Math.round(Number(c.revenue) || 0);
        const profit = Math.round(Number(c.profit) || 0);
        return [
          cropName,
          acres,
          water.toLocaleString(),
          cost.toLocaleString(),
          revenue.toLocaleString(),
          profit.toLocaleString()
        ];
      });

      autoTable(doc, {
        startY: 62,
        head: [tableHeaders],
        body: tableRows,
        theme: 'grid',
        headStyles: {
          fillColor: [34, 197, 94],
          textColor: [255, 255, 255],
          fontSize: 10,
          fontStyle: 'bold',
          halign: 'center'
        },
        bodyStyles: { fontSize: 9, textColor: [50, 50, 50] },
        columnStyles: {
          0: { cellWidth: 35, halign: 'left' },
          1: { cellWidth: 20, halign: 'center' },
          2: { cellWidth: 35, halign: 'right' },
          3: { cellWidth: 30, halign: 'right' },
          4: { cellWidth: 30, halign: 'right' },
          5: { cellWidth: 30, halign: 'right' }
        },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        margin: { left: 15, right: 15 },
        styles: { overflow: 'linebreak' }
      });

      // Summary Box
      const finalY = doc.lastAutoTable.finalY + 10;
      const boxX = 20;
      const boxY = finalY;
      const boxWidth = pageWidth - 40;
      const boxHeight = 55;

      doc.setFillColor(240, 248, 240);
      doc.rect(boxX, boxY, boxWidth, boxHeight, 'F');
      doc.setDrawColor(34, 197, 94);
      doc.setLineWidth(0.5);
      doc.rect(boxX, boxY, boxWidth, boxHeight, 'S');

      doc.setFontSize(11);
      doc.setTextColor(34, 197, 94);
      doc.setFont('helvetica', 'bold');
      doc.text('📊 Farm Summary', boxX + 8, boxY + 8);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const summaryLines = [
        `💧 Total Daily Water: ${Math.round(Number(totalWater)).toLocaleString()} liters`,
        `💰 Total Daily Cost: ₹${Math.round(Number(totalCost)).toLocaleString()}`,
        `📈 Total Revenue: ₹${Math.round(Number(totalRevenue)).toLocaleString()}`,
        `💰 Total Farm Investment: ₹${Math.round(Number(totalFarmExpense)).toLocaleString()}`,
        `✅ Net Profit: ₹${Math.round(Number(totalProfit)).toLocaleString()}`
      ];
      summaryLines.forEach((line, idx) => {
        const yPos = boxY + 18 + idx * 7;
        if (idx === 4) {
          const profit = Math.round(Number(totalProfit));
          const profitColor = profit >= 0 ? [34, 197, 94] : [255, 0, 0];
          doc.setTextColor(profitColor[0], profitColor[1], profitColor[2]);
          doc.setFont('helvetica', 'bold');
        } else {
          doc.setTextColor(0, 0, 0);
          doc.setFont('helvetica', 'normal');
        }
        doc.text(line, boxX + 8, yPos);
      });

      // Footer
      const footerY = boxY + boxHeight + 10;
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      const footerText = 'Generated by AgriWise - Smart Farming App';
      const footerWidth = doc.getStringUnitWidth(footerText) * 8 / 72 * 25.4;
      const footerX = (pageWidth - footerWidth) / 2;
      doc.text(footerText, footerX, footerY);
      doc.text('Page 1', pageWidth - 15, footerY);

      doc.save('AgriWise_Farm_Report.pdf');
      console.log('PDF saved successfully!');
    } catch (error) {
      console.error('PDF Error:', error);
      alert('❌ Error: ' + error.message + '\n\nCheck console (F12) for details.');
    }
  };

  return (
    <div className="flex flex-wrap gap-2 mt-4 mb-6">
      <button
        onClick={handleWhatsApp}
        className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow flex items-center gap-2 transition"
      >
        <span>📱</span> {t('whatsappShare')}
      </button>
      <button
        onClick={handlePDF}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg shadow flex items-center gap-2 transition"
      >
        <span>📄</span> {t('downloadPDF')}
      </button>
      <button
        onClick={handleCSV}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow flex items-center gap-2 transition"
      >
        <span>📊</span> {t('exportCSV')}
      </button>
    </div>
  );
}