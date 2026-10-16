export const solarSystemDetails = {
  panelCount: 16,
  panelWatts: 240,
  systemAgeYears: 12,
  annualYieldPerKwp: 1000,
  exportTariffPencePerKwh: 38.4,
  pvStringInsulationMOhm: 49,
  requiredPvStringInsulationMOhm: 50,
  inverterTestInputKwh: 250,
  inverterTestOutputKwh: 195,
};

export const monthlySolarReadings = [
  { month: 'Jan', actualKwh: 170, yieldFactor: 50 },
  { month: 'Feb', actualKwh: 190, yieldFactor: 57 },
  { month: 'Mar', actualKwh: 250, yieldFactor: 81 },
  { month: 'Apr', actualKwh: 330, yieldFactor: 107 },
  { month: 'May', actualKwh: 390, yieldFactor: 120 },
  { month: 'Jun', actualKwh: 420, yieldFactor: 125 },
  { month: 'Jul', actualKwh: 390, yieldFactor: 120 },
  { month: 'Aug', actualKwh: 330, yieldFactor: 102 },
  { month: 'Sep', actualKwh: 230, yieldFactor: 78 },
  { month: 'Oct', actualKwh: 100, yieldFactor: 63 },
  { month: 'Nov', actualKwh: 35, yieldFactor: 53 },
  { month: 'Dec', actualKwh: 15, yieldFactor: 44 },
];
