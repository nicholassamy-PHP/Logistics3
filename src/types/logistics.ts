// ============================================================
// Logistics Management System - Type Definitions
// ============================================================

// --- Fleet & Truck Types ---

export type TruckStatus = 'in-transit' | 'at-rest' | 'loading' | 'unloading' | 'at-border' | 'maintenance' | 'available' | 'fuel-stop';
export type TruckType = 'dry-van' | 'reefer' | 'flatbed' | 'oversize' | 'hazmat' | 'tanker' | 'step-deck' | 'lowboy';

export interface GPSPosition {
  lat: number;
  lng: number;
  timestamp: string;
  speed: number; // km/h
  heading: number; // degrees
}

export interface Truck {
  id: string;
  unitNumber: string;
  licensePlate: string;
  type: TruckType;
  make: string;
  model: string;
  year: number;
  vin: string;
  status: TruckStatus;
  currentPosition: GPSPosition;
  currentCity: string;
  currentCountry: 'MX' | 'US' | 'CA';
  driverId: string;
  trailerId?: string;
  mileage: number;
  fuelLevel: number; // percentage
  nextMaintenanceDate: string;
  nextMaintenanceMiles: number;
  insurance: {
    provider: string;
    policyNumber: string;
    expiryDate: string;
  };
  permits: TruckPermit[];
  eldConnected: boolean;
  temperatureZone?: number; // for reefer
}

export interface TruckPermit {
  type: string;
  country: 'MX' | 'US' | 'CA';
  number: string;
  expiryDate: string;
  status: 'valid' | 'expiring-soon' | 'expired';
}

// --- Driver Types ---

export type DriverStatus = 'driving' | 'on-duty' | 'sleeper' | 'off-duty' | 'available' | 'on-leave';

export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  cdlNumber: string;
  cdlState: string;
  cdlExpiry: string;
  endorsements: string[];
  status: DriverStatus;
  currentTruckId?: string;
  currentTripId?: string;
  homeBase: string;
  country: 'MX' | 'US' | 'CA';
  hoursOfService: HoursOfService;
  safetyScore: number; // 0-100
  totalMiles: number;
  hireDate: string;
  certifications: string[];
  passportNumber?: string;
  visaType?: string;
  twicCard?: boolean; // Transportation Worker ID
  hazmatEndorsement?: boolean;
  fastCard?: boolean; // Free and Secure Trade
}

export interface HoursOfService {
  drivingHoursRemaining: number; // out of 11
  dutyHoursRemaining: number; // out of 14
  cycleHoursRemaining: number; // out of 70 (8-day cycle)
  lastRestStart?: string;
  lastRestEnd?: string;
  breakRequired: boolean;
  violationCount: number;
  currentStatus: DriverStatus;
  statusSince: string;
}

// --- Trip Types ---

export type TripStatus = 'planned' | 'in-progress' | 'at-border' | 'delayed' | 'completed' | 'cancelled';
export type BorderCrossing = 'Laredo-Nuevo Laredo' | 'El Paso-Juarez' | 'Nogales' | 'Otay Mesa-Tijuana' | 'Brownsville-Matamoros' | 'Detroit-Windsor' | 'Buffalo-Fort Erie' | 'Blaine-Surrey' | 'Champlain-Lacolle';

export interface Trip {
  id: string;
  tripNumber: string;
  status: TripStatus;
  driverId: string;
  truckId: string;
  trailerId?: string;
  origin: TripLocation;
  destination: TripLocation;
  stops: TripStop[];
  borderCrossings: BorderCrossingDetail[];
  scheduledDeparture: string;
  actualDeparture?: string;
  scheduledArrival: string;
  estimatedArrival?: string;
  actualArrival?: string;
  totalDistance: number; // km
  completedDistance: number;
  cargo: CargoInfo;
  documents: ShippingDocument[];
  expenses: TripExpense[];
  fuelStops: FuelStop[];
  route: string;
  notes: string;
  customerId: string;
  ratePerMile?: number;
  totalRevenue: number;
  totalCost: number;
}

export interface TripLocation {
  name: string;
  address: string;
  city: string;
  state: string;
  country: 'MX' | 'US' | 'CA';
  zip: string;
  lat: number;
  lng: number;
  contactName?: string;
  contactPhone?: string;
}

export interface TripStop {
  id: string;
  type: 'pickup' | 'delivery' | 'rest' | 'fuel' | 'border' | 'inspection' | 'weigh-station';
  location: TripLocation;
  scheduledArrival: string;
  actualArrival?: string;
  scheduledDeparture?: string;
  actualDeparture?: string;
  status: 'pending' | 'arrived' | 'in-progress' | 'completed' | 'skipped';
  notes?: string;
  waitTime?: number; // minutes
}

export interface BorderCrossingDetail {
  crossing: BorderCrossing;
  direction: 'northbound' | 'southbound';
  scheduledTime: string;
  actualTime?: string;
  waitTime?: number; // minutes
  status: 'pending' | 'in-progress' | 'cleared' | 'held' | 'rejected';
  customsBroker?: string;
  brokerReference?: string;
  inspectionRequired: boolean;
  documents: string[];
}

export interface CargoInfo {
  description: string;
  commodity: string;
  weight: number; // kg
  pieces: number;
  pallets?: number;
  hazmatClass?: string;
  temperature?: { min: number; max: number; unit: 'C' | 'F' };
  oversizePermit?: string;
  value: number; // USD
  sealNumber?: string;
}

export interface ShippingDocument {
  type: 'BOL' | 'customs-invoice' | 'packing-list' | 'certificate-of-origin' | 'NAFTA-cert' | 'hazmat-placard' | 'oversize-permit' | 'insurance-cert' | 'pod' | 'fumigation-cert';
  number: string;
  status: 'pending' | 'submitted' | 'approved' | 'rejected';
  url?: string;
}

// --- Expense Types ---

export type ExpenseCategory = 'fuel' | 'food' | 'lodging' | 'tolls' | 'parking' | 'maintenance' | 'border-fees' | 'permits' | 'insurance' | 'other';

export interface TripExpense {
  id: string;
  tripId: string;
  driverId: string;
  category: ExpenseCategory;
  amount: number;
  currency: 'USD' | 'MXN' | 'CAD';
  amountUSD: number;
  description: string;
  date: string;
  receiptUrl?: string;
  approved: boolean;
  location?: string;
}

export interface FuelStop {
  id: string;
  tripId: string;
  truckId: string;
  location: string;
  country: 'MX' | 'US' | 'CA';
  date: string;
  gallons: number;
  pricePerGallon: number;
  totalCost: number;
  currency: 'USD' | 'MXN' | 'CAD';
  totalCostUSD: number;
  odometer: number;
  fuelType: 'diesel' | 'def';
  station: string;
  receiptNumber?: string;
}

// --- Fixed Cost Types ---

export interface FixedCost {
  id: string;
  name: string;
  category: 'lease' | 'insurance' | 'permits' | 'software' | 'office' | 'salaries' | 'utilities' | 'maintenance-contract' | 'other';
  amount: number;
  frequency: 'monthly' | 'quarterly' | 'annually';
  monthlyEquivalent: number;
  vendor?: string;
  startDate: string;
  endDate?: string;
  autoRenew: boolean;
  notes?: string;
}

// --- Dispatch Types ---

export interface DispatchLoad {
  id: string;
  loadNumber: string;
  status: 'available' | 'assigned' | 'in-transit' | 'delivered' | 'cancelled';
  serviceType: 'ftl' | 'ltl' | 'oversize' | 'hazmat' | 'reefer' | 'expedited';
  origin: TripLocation;
  destination: TripLocation;
  pickupDate: string;
  deliveryDate: string;
  weight: number;
  rate: number;
  rateType: 'flat' | 'per-mile' | 'per-cwt';
  distance: number;
  assignedDriverId?: string;
  assignedTruckId?: string;
  customerId: string;
  commodity: string;
  specialRequirements?: string[];
  priority: 'standard' | 'expedited' | 'critical';
}

// --- Cross-Border Compliance ---

export interface ComplianceItem {
  id: string;
  type: 'permit' | 'license' | 'certification' | 'insurance' | 'registration';
  name: string;
  entity: string; // truck, driver, company
  entityId: string;
  country: 'MX' | 'US' | 'CA';
  number: string;
  issueDate: string;
  expiryDate: string;
  status: 'valid' | 'expiring-soon' | 'expired' | 'pending-renewal';
  daysUntilExpiry: number;
  renewalCost?: number;
  issuingAuthority: string;
}

export interface CustomsEntry {
  id: string;
  entryNumber: string;
  tripId: string;
  direction: 'import' | 'export';
  country: 'MX' | 'US' | 'CA';
  broker: string;
  status: 'draft' | 'submitted' | 'under-review' | 'cleared' | 'held';
  duties: number;
  taxes: number;
  brokerFees: number;
  totalCost: number;
  submittedDate?: string;
  clearedDate?: string;
  hsCode: string;
  description: string;
}

// --- Maintenance Types ---

export interface MaintenanceRecord {
  id: string;
  truckId: string;
  type: 'preventive' | 'repair' | 'inspection' | 'tire' | 'brake' | 'engine' | 'electrical' | 'body';
  description: string;
  date: string;
  mileageAtService: number;
  cost: number;
  vendor: string;
  status: 'scheduled' | 'in-progress' | 'completed';
  nextServiceDate?: string;
  nextServiceMiles?: number;
  parts?: string[];
}

// --- IFTA (Fuel Tax) Types ---

export interface IFTARecord {
  quarter: string;
  jurisdiction: string;
  country: 'MX' | 'US' | 'CA';
  totalMiles: number;
  taxableMiles: number;
  taxPaidGallons: number;
  taxRate: number;
  taxOwed: number;
  taxPaid: number;
  netTaxDue: number;
}

// --- Rate Management ---

export interface LaneRate {
  id: string;
  origin: string;
  destination: string;
  originCountry: 'MX' | 'US' | 'CA';
  destinationCountry: 'MX' | 'US' | 'CA';
  serviceType: 'ftl' | 'ltl' | 'oversize' | 'hazmat' | 'reefer';
  rate: number;
  rateType: 'flat' | 'per-mile';
  distance: number;
  transitDays: number;
  fuelSurcharge: number;
  effectiveDate: string;
  expiryDate?: string;
  customerId?: string;
  notes?: string;
}

// --- Dashboard Tab Type (extended) ---

export type LogisticsTab =
  | 'logistics-dashboard'
  | 'fleet'
  | 'trips'
  | 'drivers'
  | 'fuel'
  | 'dispatch'
  | 'compliance'
  | 'maintenance'
  | 'rates'
  | 'payroll'
  | 'crm-clients'
  | 'crm-pipeline'
  | 'crm-bowtie'
  | 'services'
  | 'finance-sales'
  | 'finance-expenses'
  | 'finance-fixed-costs'
  | 'finance-pl'
  | 'finance-invoicing'
  | 'notifications'
  | 'reporting'
  | 'ai-assistant'
  | 'executive'
  | 'revenue'
  | 'expenses'
  | 'cost-of-sales'
  | 'pl'
  | 'balance-sheet'
  | 'cash-flow'
  | 'scenario'
  | 'risks'
  | 'recommendations';
