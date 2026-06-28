import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const cropData = {
  Pomegranate: {
    plantsPerAcre: 625,
    baseWaterPerPlant: 10,
    sowingMonths: [6, 7],
    harvestMonths: [12, 1],
    yieldPerAcre: 8000,
    marketPricePerKg: 80,
    inputCostPerAcre: 40000,
    fertilizers: {
      'Urea': 120,
      'DAP': 80,
      'Potash': 50,
      'Pesticide': 2.5,
    }
  },
  Sugarcane: {
    plantsPerAcre: 5000,
    baseWaterPerPlant: 6,
    sowingMonths: [1, 2, 3],
    harvestMonths: [11, 12],
    yieldPerAcre: 40000,
    marketPricePerKg: 4,
    inputCostPerAcre: 35000,
    fertilizers: {
      'Urea': 200,
      'DAP': 120,
      'Potash': 80,
      'Pesticide': 3.0,
    }
  },
  Cotton: {
    plantsPerAcre: 3000,
    baseWaterPerPlant: 5,
    sowingMonths: [5, 6],
    harvestMonths: [10, 11],
    yieldPerAcre: 1500,
    marketPricePerKg: 60,
    inputCostPerAcre: 30000,
    fertilizers: {
      'Urea': 150,
      'DAP': 100,
      'Potash': 60,
      'Pesticide': 3.5,
    }
  },
  Onion: {
    plantsPerAcre: 40000,
    baseWaterPerPlant: 0.4,
    sowingMonths: [10, 11, 12],
    harvestMonths: [3, 4],
    yieldPerAcre: 20000,
    marketPricePerKg: 20,
    inputCostPerAcre: 50000,
    fertilizers: {
      'Urea': 80,
      'DAP': 60,
      'Potash': 40,
      'Pesticide': 2.0,
    }
  },
  Wheat: {
    plantsPerAcre: 400000,
    baseWaterPerPlant: 0.25,
    sowingMonths: [10, 11],
    harvestMonths: [3, 4],
    yieldPerAcre: 3000,
    marketPricePerKg: 25,
    inputCostPerAcre: 25000,
    fertilizers: {
      'Urea': 100,
      'DAP': 70,
      'Potash': 40,
      'Pesticide': 1.5,
    }
  },
  Corn: {
    plantsPerAcre: 22000,
    baseWaterPerPlant: 1.2,
    sowingMonths: [6, 7],
    harvestMonths: [10, 11],
    yieldPerAcre: 4000,
    marketPricePerKg: 20,
    inputCostPerAcre: 28000,
    fertilizers: {
      'Urea': 130,
      'DAP': 90,
      'Potash': 50,
      'Pesticide': 2.0,
    }
  },
};

const seasonFactor = { Summer: 1.2, Rainy: 0.5, Winter: 0.8 };
const soilFactor = { Sandy: 1.2, Loamy: 1.0, Clay: 0.9 };
const irrigationFactor = { Drip: 0.8, Flood: 1.5 };
const growthFactor = {
  'Early (Seedling)': 0.7,
  'Mid (Vegetative)': 1.0,
  'Late (Flowering/Ripening)': 0.9
};

const DEFAULT_PUMP_CAPACITY = 5000;
const ELECTRICITY_RATE_PER_KWH = 7;
const DEFAULT_LAT = 18.5204;
const DEFAULT_LON = 73.8567;

const ACTIVITY_TYPES = [
  'Sowing',
  'Fertilizing',
  'Pesticide',
  'Weeding',
  'Irrigation',
  'Harvesting',
  'Other'
];

// ----- Task generation rules -----
const getTasksForCrop = (crop, growthStage) => {
  const tasks = [];
  const cropName = crop;

  if (growthStage === 'Early (Seedling)') {
    tasks.push(`🌱 ${cropName}: Ensure proper watering (keep soil moist)`);
    tasks.push(`🌱 ${cropName}: Apply starter fertilizer (high phosphorus)`);
    if (cropName === 'Pomegranate' || cropName === 'Sugarcane') {
      tasks.push(`🌱 ${cropName}: Monitor for early pest infestation`);
    }
  } else if (growthStage === 'Mid (Vegetative)') {
    tasks.push(`🌿 ${cropName}: Apply nitrogen-rich fertilizer (DAP/Urea)`);
    tasks.push(`🌿 ${cropName}: Deep watering to promote root growth`);
    if (cropName === 'Cotton' || cropName === 'Corn') {
      tasks.push(`🌿 ${cropName}: Check for weed growth – remove if needed`);
    }
    if (cropName === 'Sugarcane') {
      tasks.push(`🌿 Sugarcane: Apply Urea and earthing up soil`);
    }
  } else if (growthStage === 'Late (Flowering/Ripening)') {
    tasks.push(`🌸 ${cropName}: Apply potassium/phosphorus for flowering/fruiting`);
    tasks.push(`🌸 ${cropName}: Reduce watering slightly to improve fruit quality`);
    if (cropName === 'Pomegranate' || cropName === 'Cotton') {
      tasks.push(`🌸 ${cropName}: Spray for fruit borer or pests`);
    }
    if (cropName === 'Wheat' || cropName === 'Onion') {
      tasks.push(`🌾 ${cropName}: Prepare for harvesting (watch for maturity)`);
    }
  }
  return tasks;
};

const useFarmStore = create(
  persist(
    (set, get) => ({
      // ----- State -----
      plots: [],
      tasks: [],
      inventory: [],
      farmName: "Changdev Thombal's Farm",
      pumpCapacity: DEFAULT_PUMP_CAPACITY,
      electricityRate: ELECTRICITY_RATE_PER_KWH,
      weather: null,
      weatherLoading: false,
      weatherError: null,
      lat: DEFAULT_LAT,
      lon: DEFAULT_LON,
      activityTypes: ACTIVITY_TYPES,

      // ----- Location & Weather -----
      setLocation: (lat, lon) => set({ lat, lon }),

      fetchWeather: async () => {
        const { lat, lon } = get();
        set({ weatherLoading: true, weatherError: null });
        try {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=2`;
          const res = await fetch(url);
          if (!res.ok) throw new Error('Weather API failed');
          const data = await res.json();
          const currentTemp = data.current_weather.temperature;
          const todayRain = data.daily.precipitation_probability_max[0] || 0;
          const tomorrowRain = data.daily.precipitation_probability_max[1] || 0;
          const weatherCode = data.current_weather.weathercode;
          let condition = 'Clear';
          if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) condition = 'Rainy';
          else if ([71, 73, 75, 77].includes(weatherCode)) condition = 'Snowy';
          else if ([95, 96, 99].includes(weatherCode)) condition = 'Thunderstorm';
          else if ([3].includes(weatherCode)) condition = 'Cloudy';
          else if ([0, 1].includes(weatherCode)) condition = 'Clear';
          set({
            weather: { temp: Math.round(currentTemp), rainChance: todayRain, tomorrowRain, condition },
            weatherLoading: false,
          });
        } catch (error) {
          set({ weatherError: error.message, weatherLoading: false });
        }
      },

      getTemperatureMultiplier: () => {
        const { weather } = get();
        if (weather && weather.temp > 35) return 1.1;
        return 1.0;
      },

      // ----- Pump & Electricity -----
      setPumpCapacity: (capacity) => set({ pumpCapacity: capacity }),
      setElectricityRate: (rate) => set({ electricityRate: rate }),

      // ----- Farm Name -----
      setFarmName: (name) => set({ farmName: name }),

      // ----- Plot Management -----
      addPlot: (plot) => {
        const newPlot = {
          ...plot,
          id: Date.now(),
          irrigationMethod: plot.irrigationMethod || 'Drip',
          pumpHP: plot.pumpHP || 5,
          growthStage: plot.growthStage || 'Mid (Vegetative)',
          logs: [],
        };
        set((state) => ({ plots: [...state.plots, newPlot] }));
        get().generateTasks();
      },

      updatePlot: (id, updatedPlot) => {
        set((state) => ({
          plots: state.plots.map((p) => (p.id === id ? { ...p, ...updatedPlot } : p)),
        }));
        get().generateTasks();
      },

      removePlot: (id) => {
        set((state) => ({
          plots: state.plots.filter((p) => p.id !== id),
          tasks: state.tasks.filter((t) => t.plotId !== id),
        }));
      },

      // ----- Activity Logs -----
      addLog: (plotId, logData) => {
        const newLog = {
          id: Date.now(),
          ...logData,
          date: logData.date || new Date().toISOString().split('T')[0],
        };
        set((state) => ({
          plots: state.plots.map((p) =>
            p.id === plotId ? { ...p, logs: [...p.logs, newLog] } : p
          ),
        }));
        get().generateTasks();
      },

      removeLog: (plotId, logId) => {
        set((state) => ({
          plots: state.plots.map((p) =>
            p.id === plotId ? { ...p, logs: p.logs.filter((l) => l.id !== logId) } : p
          ),
        }));
      },

      getPlotLogs: (plotId) => {
        const { plots } = get();
        const plot = plots.find(p => p.id === plotId);
        return plot ? plot.logs : [];
      },

      // ----- Fertilizer & Pesticide Calculator -----
      getFertilizerRecommendation: (plot) => {
        const crop = cropData[plot.crop];
        if (!crop || !crop.fertilizers) return null;
        const acres = plot.acres || 1;
        const result = {};
        Object.keys(crop.fertilizers).forEach(name => {
          const perAcre = crop.fertilizers[name];
          result[name] = Math.round(perAcre * acres * 10) / 10;
        });
        return result;
      },

      // ----- INVENTORY MANAGEMENT (FIXED) -----
      addInventoryItem: (item) => {
        const newItem = {
          id: Date.now(),
          ...item,
          quantity: parseFloat(item.quantity) || 0,
        };
        set((state) => ({
          inventory: [...state.inventory, newItem]
        }));
      },

      updateInventoryItem: (id, updatedItem) => {
        set((state) => ({
          inventory: state.inventory.map((item) =>
            item.id === id ? { ...item, ...updatedItem, quantity: parseFloat(updatedItem.quantity) || 0 } : item
          )
        }));
      },

      removeInventoryItem: (id) => {
        set((state) => ({
          inventory: state.inventory.filter((item) => item.id !== id)
        }));
      },

      // --- FIXED: useInventoryItem now correctly deducts stock ---
      useInventoryItem: (id, usedQuantity) => {
        set((state) => ({
          inventory: state.inventory.map((item) => {
            if (item.id === id) {
              const currentQty = Number(item.quantity) || 0;
              const used = Number(usedQuantity) || 0;
              const newQty = Math.max(0, currentQty - used);
              console.log(`📦 Inventory: ${item.name} ${currentQty} → ${newQty} (used: ${used})`);
              return { ...item, quantity: newQty };
            }
            return item;
          })
        }));
      },

      getInventoryItemByName: (name) => {
        const { inventory } = get();
        return inventory.find(item => item.name === name);
      },

      // --- FIXED: applyFertilizer uses the corrected useInventoryItem ---
      applyFertilizer: (plotId, fertilizerName, quantity, cost) => {
        const { inventory, useInventoryItem, addLog } = get();
        const stockItem = inventory.find(item => item.name === fertilizerName);
        const unit = fertilizerName === 'Pesticide' ? 'L' : 'kg';
        const qty = Number(quantity) || 0;
        let usedFromStock = false;
        let stockQuantity = 0;

        if (stockItem) {
          stockQuantity = Number(stockItem.quantity) || 0;
          if (stockQuantity >= qty) {
            useInventoryItem(stockItem.id, qty);
            usedFromStock = true;
          }
        }

        const note = `Applied ${fertilizerName} (${qty} ${unit})${usedFromStock ? ' ✅ (from stock)' : ' ⚠️ (stock insufficient, logged manually)'}`;
        addLog(plotId, {
          type: 'Fertilizing',
          cost: cost || 0,
          notes: note,
          date: new Date().toISOString().split('T')[0],
        });

        // Mark matching task as done
        const { tasks } = get();
        const taskToRemove = tasks.find(t => 
          t.plotId === plotId && 
          t.text.includes(fertilizerName) && 
          !t.done
        );
        if (taskToRemove) {
          set((state) => ({
            tasks: state.tasks.map(t => 
              t.id === taskToRemove.id ? { ...t, done: true } : t
            )
          }));
        }
      },

      // ----- TASKS SYSTEM -----
      generateTasks: () => {
        const { plots, weather, tasks } = get();
        let newTasks = [...tasks];
        newTasks = newTasks.filter(t => t.type !== 'weather');

        const cropKeys = new Set();
        newTasks.forEach(t => {
          if (t.type === 'crop') {
            const key = `${t.text}|${t.plotId}`;
            cropKeys.add(key);
          }
        });

        plots.forEach(plot => {
          const cropTasks = getTasksForCrop(plot.crop, plot.growthStage);
          cropTasks.forEach(taskText => {
            const key = `${taskText}|${plot.id}`;
            if (!cropKeys.has(key)) {
              newTasks.push({
                id: Date.now() + Math.random() * 1000 + newTasks.length,
                plotId: plot.id,
                crop: plot.crop,
                text: taskText,
                done: false,
                date: new Date().toISOString().split('T')[0],
                type: 'crop'
              });
              cropKeys.add(key);
            }
          });
        });

        if (weather) {
          const weatherConditions = [];
          if (weather.tomorrowRain > 60) {
            weatherConditions.push({
              id: 'weather-rain-tomorrow',
              text: `☔ Rain expected tomorrow (${weather.tomorrowRain}%). Skip irrigation today to save water.`
            });
          }
          if (weather.temp > 35) {
            weatherConditions.push({
              id: 'weather-heat-today',
              text: `🔥 High heat (${weather.temp}°C). Increase watering by 10% today.`
            });
          }
          if (weather.rainChance > 70 && weather.temp < 30) {
            weatherConditions.push({
              id: 'weather-rain-today',
              text: `🌧️ Rain today (${weather.rainChance}%). No need to irrigate – let nature do its job!`
            });
          }

          weatherConditions.forEach(wc => {
            newTasks = newTasks.filter(t => t.id !== wc.id);
            newTasks.push({
              id: wc.id,
              plotId: null,
              crop: 'All Crops',
              text: wc.text,
              done: false,
              date: new Date().toISOString().split('T')[0],
              type: 'weather'
            });
          });
        }

        set({ tasks: newTasks });
      },

      toggleTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId ? { ...t, done: !t.done } : t
          )
        }));
      },

      removeTask: (taskId) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== taskId)
        }));
      },

      clearDoneTasks: () => {
        set((state) => ({
          tasks: state.tasks.filter((t) => !t.done)
        }));
      },

      // ----- Water Calculations -----
      calculatePlotWater: (plot) => {
        const crop = cropData[plot.crop];
        if (!crop) return 0;
        const seasonMult = seasonFactor[plot.season];
        const soilMult = soilFactor[plot.soilType];
        const irrigationMult = irrigationFactor[plot.irrigationMethod] || 1;
        const growthMult = growthFactor[plot.growthStage] || 1.0;
        const tempMult = get().getTemperatureMultiplier();
        const totalPlants = plot.acres * crop.plantsPerAcre;
        let water = totalPlants * crop.baseWaterPerPlant * seasonMult * soilMult;
        water = water * irrigationMult * growthMult * tempMult;
        return Math.round(water);
      },

      calculatePumpHours: (plot) => {
        const water = get().calculatePlotWater(plot);
        const pumpCapacity = get().pumpCapacity;
        if (pumpCapacity <= 0) return 0;
        return Math.round((water / pumpCapacity) * 10) / 10;
      },

      calculateElectricityCost: (plot) => {
        const hours = get().calculatePumpHours(plot);
        const hp = plot.pumpHP || 5;
        const kwh = hp * 0.75;
        return Math.round(hours * kwh * get().electricityRate);
      },

      // ----- Cost & Profit -----
      calculateYield: (plot) => {
        const crop = cropData[plot.crop];
        if (!crop) return 0;
        return Math.round(plot.acres * crop.yieldPerAcre);
      },

      calculateRevenue: (plot) => {
        const crop = cropData[plot.crop];
        if (!crop) return 0;
        const yieldTotal = get().calculateYield(plot);
        return Math.round(yieldTotal * crop.marketPricePerKg);
      },

      calculateInputCost: (plot) => {
        const crop = cropData[plot.crop];
        if (!crop) return 0;
        return Math.round(plot.acres * crop.inputCostPerAcre);
      },

      calculateTotalExpense: (plot) => {
        const waterCost = get().calculateElectricityCost(plot);
        const inputCost = get().calculateInputCost(plot);
        const logCost = plot.logs ? plot.logs.reduce((sum, log) => sum + (Number(log.cost) || 0), 0) : 0;
        return inputCost + waterCost + logCost;
      },

      calculateProfit: (plot) => {
        const revenue = get().calculateRevenue(plot);
        const expense = get().calculateTotalExpense(plot);
        return revenue - expense;
      },

      // ----- Farm Summary -----
      getFarmSummary: () => {
        const { plots } = get();
        if (plots.length === 0) return null;

        const cropDetails = plots.map(p => {
          const water = get().calculatePlotWater(p);
          const cost = get().calculateElectricityCost(p);
          const revenue = get().calculateRevenue(p);
          const profit = get().calculateProfit(p);
          const totalExpense = get().calculateTotalExpense(p);
          return {
            crop: p.crop,
            acres: p.acres,
            water,
            cost,
            revenue,
            profit,
            totalExpense,
            logs: p.logs || []
          };
        });

        const totalWater = cropDetails.reduce((sum, c) => sum + c.water, 0);
        const totalCost = cropDetails.reduce((sum, c) => sum + c.cost, 0);
        const totalRevenue = cropDetails.reduce((sum, c) => sum + c.revenue, 0);
        const totalProfit = cropDetails.reduce((sum, c) => sum + c.profit, 0);
        const totalFarmExpense = cropDetails.reduce((sum, c) => sum + c.totalExpense, 0);

        return {
          crops: cropDetails,
          totalWater,
          totalCost,
          totalRevenue,
          totalProfit,
          totalFarmExpense,
          plotCount: plots.length,
          generatedOn: new Date().toLocaleString()
        };
      },

      // ----- Totals -----
      getTotalWater: () => {
        const { plots } = get();
        return plots.reduce((total, plot) => total + get().calculatePlotWater(plot), 0);
      },

      getTotalPumpHours: () => {
        const { plots } = get();
        return plots.reduce((total, plot) => total + get().calculatePumpHours(plot), 0);
      },

      getTotalElectricityCost: () => {
        const { plots } = get();
        return plots.reduce((total, plot) => total + get().calculateElectricityCost(plot), 0);
      },

      getTotalProfit: () => {
        const { plots } = get();
        return plots.reduce((total, plot) => total + get().calculateProfit(plot), 0);
      },

      getTotalFarmExpense: () => {
        const { plots } = get();
        return plots.reduce((total, plot) => total + get().calculateTotalExpense(plot), 0);
      },

      // ----- Crop Alerts -----
      getCropAlerts: () => {
        const currentMonth = new Date().getMonth() + 1;
        const alerts = [];
        const addedAlerts = new Set();
        const { plots } = get();

        plots.forEach(plot => {
          const cropInfo = cropData[plot.crop];
          if (!cropInfo) return;

          if (cropInfo.sowingMonths.includes(currentMonth)) {
            const key = `${plot.crop}-sowing`;
            if (!addedAlerts.has(key)) {
              addedAlerts.add(key);
              alerts.push({
                crop: plot.crop,
                type: 'sowing',
                message: `🌱 Time to sow ${plot.crop}! (This month)`
              });
            }
          }

          if (cropInfo.harvestMonths.includes(currentMonth)) {
            const key = `${plot.crop}-harvest`;
            if (!addedAlerts.has(key)) {
              addedAlerts.add(key);
              alerts.push({
                crop: plot.crop,
                type: 'harvest',
                message: `🌾 ${plot.crop} is ready for harvest!`
              });
            }
          }
        });

        return alerts;
      },

      getGrowthStages: () => Object.keys(growthFactor),
      getActivityTypes: () => ACTIVITY_TYPES,
    }),
    {
      name: 'agriwise-plots',
    }
  )
);

export default useFarmStore;