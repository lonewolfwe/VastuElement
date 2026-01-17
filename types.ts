export interface RoomPlacement {
  room: string;
  direction: string; // e.g., "North East", "South West"
}

export interface VastuDetails {
  facingDirection: string;
  entranceLocation: string;
  kitchen: string;
  masterBedroom: string;
  livingRoom: string;
  poojaRoom: string;
  toilet: string;
  shape: string;
  brahmasthan: string; // center status
  mirrors: string;
  ventilation: string;
}

export interface Defect {
  id: string;
  area: string;
  issue: string;
  severity: 'High' | 'Medium' | 'Low';
  suggestedRemedies: string[];
}

export interface SelectedRemedy {
  defectId: string;
  remedy: string;
}

export interface ConsultantProfile {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  logoUrl?: string;
}

export interface AppState {
  step: number;
  layoutImage: string | null;
  compassRotation: number; // Degrees
  compassScale: number;
  compassPosition: { x: number; y: number };
  layoutScale: number; // New field for image zoom
  vastuDetails: VastuDetails;
  identifiedDefects: Defect[];
  selectedRemedies: SelectedRemedy[];
  consultant: ConsultantProfile;
  isGeneratingAnalysis: boolean;
}

export const DIRECTIONS = [
  "North", "North-East", "East", "South-East", 
  "South", "South-West", "West", "North-West"
];

export const ROOMS = [
  "Main Entrance", "Kitchen", "Master Bedroom", 
  "Living Room", "Pooja Room", "Toilet/Bathroom"
];