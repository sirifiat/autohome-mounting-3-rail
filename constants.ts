
export const CANVAS_CONFIG = {
  panelWidth: 60,
  panelHeight: 100,
  gapX: 12,
  gapY: 60,
  margin: 40,
  railColors: '#94a3b8',
  panelColor: 'rgba(30, 58, 138, 0.9)',
  panelStroke: '#bae6fd',
  lFeetColor: '#ef4444',
  midClampColor: '#fbbf24',
  endClampColor: '#10b981',
  spliceColor: '#a855f7',
  groundingColor: '#000000',
  groundingBorder: '#facc15'
};

export const CALCULATION_RULES = {
  lFeetPerPanel: 3,
  endClampsPerRow: 6,
  midClampsPerGap: 3,
  spliceThreshold: 4, // Join rails every X panels
  railLengthMeters: 4.2,
  panelsPerRailFactor: 0.75
};
