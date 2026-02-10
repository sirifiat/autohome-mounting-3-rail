
export interface SolarLayout {
  panelsPerRow: number;
  rows: number;
}

export interface BOMData {
  totalPanels: number;
  lFeet: number;
  endClamps: number;
  midClamps: number;
  grounding: number;
  splices: number;
  rails: number;
}

export interface AIAdviceResponse {
  summary: string;
  installationTips: string[];
  safetyWarnings: string[];
  structuralConsiderations: string;
}
