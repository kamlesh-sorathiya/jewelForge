import type { Equipment } from '../features/equipment/types/equipment';

export const equipment: Equipment[] = [
  {
    id: 'MCH-001',
    name: 'CNC cutting Machine',
    line: 'Line A',
    status: 'Operational',
    utilization: 70,
    temperatureC: 68,
    lastMaintenance: '2026-11-28',
    manufacturer: 'Haas Automation',
    model: 'VF-2',
    serialNumber: 'HA-VF2-88421',
    installedOn: '2023-04-12',
    nextMaintenance: '2026-12-28',
    maintenanceNotes: 'Routine lubrication and spindle inspection completed. No outstanding issues.',
    recentEvents: [
      {
        date: '2026-12-08 09:36',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 09:24',
        title: 'Status changed to Free',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'info'
      },
      {
        date: '2026-12-08 09:13',
        title: 'Status changed to Maintenance',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 08:42',
        title: 'Production cycle started',
        description: 'Morning production run started on schedule.',
        severity: 'success'
      },
      {
        date: '2026-12-07 16:10',
        title: 'Tooling inspection',
        description: 'Tool wear checked and within acceptable tolerance.',
        severity: 'info'
      }
    ]
  },
  {
    id: 'MCH-002',
    name: 'Hydraulic Press',
    line: 'Line A',
    status: 'Operational',
    utilization: 84,
    temperatureC: 79,
    lastMaintenance: '2026-11-19',
    manufacturer: 'Schuler Group',
    model: 'HPX-400',
    serialNumber: 'SG-HPX-400-1902',
    installedOn: '2022-08-03',
    nextMaintenance: '2026-12-12',
    maintenanceNotes: 'Hydraulic temperature is trending above its normal operating range. Inspect cooling circuit.',
    recentEvents: [
      {
        date: '2026-12-08 09:28',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 04:52',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 08:15',
        title: 'Temperature threshold warning',
        description: 'Hydraulic oil temperature reached 79°C.',
        severity: 'warning'
      },
      {
        date: '2026-12-08 06:00',
        title: 'Shift startup check',
        description: 'Pressure and safety interlocks passed.',
        severity: 'success'
      }
    ]
  },
  {
    id: 'MCH-003', name: 'Roller Machine', line: 'Line B', status: 'Operational', utilization: 76,
    temperatureC: 54, lastMaintenance: '2026-12-01', manufacturer: 'Dorner', model: '2200 Series',
    serialNumber: 'DR-22-77104', installedOn: '2024-01-18', nextMaintenance: '2027-01-01',
    maintenanceNotes: 'Belt alignment verified. Bearings inspected with no abnormal vibration detected.',
    recentEvents: [
      { date: '2026-12-08 08:30', title: 'Line speed adjusted', description: 'Conveyor speed synchronized with packaging station.', severity: 'info' },
      { date: '2026-12-01 14:20', title: 'Preventive maintenance completed', description: 'Belt tension and roller alignment checked.', severity: 'success' },
    ],
  },
  {
    id: 'MCH-004',
    name: 'Wax Machine',
    line: 'Line B',
    status: 'Operational',
    utilization: 70,
    temperatureC: 91,
    lastMaintenance: '2026-10-30',
    manufacturer: 'FANUC',
    model: 'M-20iD/25',
    serialNumber: 'FN-M20-55290',
    installedOn: '2021-11-09',
    nextMaintenance: 'Overdue',
    maintenanceNotes: 'Robot paused after thermal alarm. Keep isolated until the drive unit has been inspected by maintenance.',
    recentEvents: [
      {
        date: '2026-12-08 10:45',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 10:43',
        title: 'Status changed to Free',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'info'
      },
      {
        date: '2026-12-08 09:13',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 05:06',
        title: 'Status changed to Maintenance',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 05:05',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 05:03',
        title: 'Status changed to Maintenance',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 05:03',
        title: 'Status changed to Operational',
        description: 'Status updated by a plant supervisor in the operations workspace.',
        severity: 'success'
      },
      {
        date: '2026-12-08 09:02',
        title: 'Thermal alarm triggered',
        description: 'Drive temperature exceeded the configured safety threshold.',
        severity: 'error'
      },
      {
        date: '2026-12-08 09:03',
        title: 'Automatic protective stop',
        description: 'Motion halted by the equipment safety controller.',
        severity: 'error'
      }
    ]
  },
  {
    id: 'MCH-005', name: 'Molding Machine', line: 'Line C', status: 'Maintenance', utilization: 0,
    temperatureC: 29, lastMaintenance: '2026-12-05', manufacturer: 'ENGEL', model: 'e-mac 170',
    serialNumber: 'EN-EM170-66108', installedOn: '2022-02-21', nextMaintenance: '2026-12-15',
    maintenanceNotes: 'Scheduled mold change and hydraulic seal replacement in progress.',
    recentEvents: [
      { date: '2026-12-08 07:30', title: 'Maintenance work started', description: 'Technician team began scheduled mold change.', severity: 'info' },
      { date: '2026-12-05 15:45', title: 'Preventive maintenance completed', description: 'Hydraulic inspection completed before current work order.', severity: 'success' },
    ],
  },
];
