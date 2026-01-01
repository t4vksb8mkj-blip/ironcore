
import { Asset, AssetStatus, WorkOrder, WorkOrderStatus, Priority, Customer } from './types';

export const MOCK_ASSETS: Asset[] = [
  {
    id: 'AST-001',
    name: 'Caterpillar 320 GC',
    brand: 'Caterpillar',
    model: '320 GC Excavator',
    serial: 'CAT320GC-09823',
    status: AssetStatus.IN_SERVICE,
    hours: 1240,
    location: 'Site B - Austin, TX',
    lastMaintenance: '2023-11-15',
    category: 'Excavators',
    assignedTechnician: 'Marcus V.',
    image: 'https://picsum.photos/seed/cat320/400/300'
  },
  {
    id: 'AST-002',
    name: 'John Deere 850L',
    brand: 'John Deere',
    model: '850L Crawler Dozer',
    serial: 'JD850L-5521',
    status: AssetStatus.UNDER_REPAIR,
    hours: 3105,
    location: 'Main Yard - Houston, TX',
    lastMaintenance: '2024-01-10',
    category: 'Dozers',
    assignedTechnician: 'Marcus V.',
    image: 'https://picsum.photos/seed/deere850/400/300'
  },
  {
    id: 'AST-003',
    name: 'Komatsu PC210LC',
    brand: 'Komatsu',
    model: 'PC210LC-11',
    serial: 'KOMPC210-7712',
    status: AssetStatus.OUT_OF_SERVICE,
    hours: 890,
    location: 'Site A - Dallas, TX',
    lastMaintenance: '2023-09-22',
    category: 'Excavators',
    assignedTechnician: 'Sarah K.',
    image: 'https://picsum.photos/seed/komatsu/400/300'
  },
  {
    id: 'AST-004',
    name: 'Case 580 Super N',
    brand: 'Case',
    model: '580 Super N Backhoe',
    serial: 'CASE580SN-2210',
    status: AssetStatus.IN_SERVICE,
    hours: 450,
    location: 'Site C - San Antonio, TX',
    lastMaintenance: '2024-02-01',
    category: 'Backhoes',
    assignedTechnician: 'Dave R.',
    image: 'https://picsum.photos/seed/case580/400/300'
  }
];

export const MOCK_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-1024',
    assetId: 'AST-002',
    assetName: 'John Deere 850L',
    status: WorkOrderStatus.IN_PROGRESS,
    priority: Priority.HIGH,
    title: 'Hydraulic System Leak Investigation',
    technician: 'Marcus V.',
    dueDate: '2024-05-20',
    costEstimate: 1250
  },
  {
    id: 'WO-1025',
    assetId: 'AST-003',
    assetName: 'Komatsu PC210LC',
    status: WorkOrderStatus.PENDING_PARTS,
    priority: Priority.CRITICAL,
    title: 'Engine Cooling Fan Replacement',
    technician: 'Sarah K.',
    dueDate: '2024-05-18',
    costEstimate: 3400
  },
  {
    id: 'WO-1026',
    assetId: 'AST-001',
    assetName: 'Caterpillar 320 GC',
    status: WorkOrderStatus.OPEN,
    priority: Priority.MEDIUM,
    title: '500-Hour Scheduled PM',
    technician: 'Unassigned',
    dueDate: '2024-05-25',
    costEstimate: 850
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-01',
    name: 'BuildRight Construction',
    sites: ['Site A', 'Site B', 'Site D'],
    contactPerson: 'James Wilson',
    email: 'j.wilson@buildright.com',
    activeWorkOrders: 4
  },
  {
    id: 'CUST-02',
    name: 'Lone Star Logistics',
    sites: ['Main Depot', 'Port Arthur'],
    contactPerson: 'Sarah Jenkins',
    email: 's.jenkins@lonestar.com',
    activeWorkOrders: 2
  }
];

export const THEME = {
  colors: {
    bg: '#0f1115',
    card: '#1a1d23',
    border: '#2d333d',
    textPrimary: '#f3f4f6',
    textSecondary: '#9ca3af',
    accentYellow: '#fbbf24', // CAT yellow
    accentOrange: '#f97316', // Safety orange
    statusGreen: '#22c55e',
    statusRed: '#ef4444',
    statusBlue: '#3b82f6'
  }
};
