export type EquipmentStatus = 'Free' | 'Operational' | 'Error' | 'Critical' | 'Maintenance';

export interface EquipmentEvent {
  date: string;
  title: string;
  description: string;
  severity: 'info' | 'warning' | 'error' | 'success';
}

export interface Equipment {
  id: string;
  name: string;
  line: string;
  status: EquipmentStatus;
  utilization: number;
  temperatureC: number;
  lastMaintenance: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  installedOn: string;
  nextMaintenance: string;
  maintenanceNotes: string;
  recentEvents: EquipmentEvent[];
}
