
export enum AssetStatus {
  IN_SERVICE = 'In Service',
  OUT_OF_SERVICE = 'Out of Service',
  UNDER_REPAIR = 'Under Repair',
  RETIRED = 'Retired'
}

export enum WorkOrderStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  PENDING_PARTS = 'Pending Parts',
  COMPLETED = 'Completed',
  INVOICED = 'Invoiced'
}

export enum Priority {
  CRITICAL = 'Critical',
  HIGH = 'High',
  MEDIUM = 'Medium',
  LOW = 'Low'
}

export interface Asset {
  id: string;
  name: string;
  brand: string;
  model: string;
  serial: string;
  status: AssetStatus;
  hours: number;
  location: string;
  lastMaintenance: string;
  category: string;
  assignedTechnician?: string;
  image?: string;
}

export interface WorkOrder {
  id: string;
  assetId: string;
  assetName: string;
  status: WorkOrderStatus;
  priority: Priority;
  title: string;
  technician: string;
  dueDate: string;
  costEstimate: number;
}

export interface Customer {
  id: string;
  name: string;
  sites: string[];
  contactPerson: string;
  email: string;
  activeWorkOrders: number;
}
