export type UserRole = "patient" | "hospital" | "pharmacy" | "chw";

export type DataFreshnessSource = "DEMO" | "PROVIDER_REPORTED" | "PATIENT_CONFIRMED" | "UNVERIFIED_EXTRACTION";

export interface Hospital {
  id: string;
  name: string;
  city: string;
  address: string;
  distanceKm: number;
  rating: number;
  specialties: string[];
  affordabilityTier: "Public / Subsidized" | "Moderate" | "Specialty Tertiary";
  estOpdFee: string;
  schemesAccepted: string[];
  icuAvailable: number;
  icuTotal: number;
  generalAvailable: number;
  generalTotal: number;
  ventilatorAvailable: number;
  ventilatorTotal: number;
  emergencyReady: boolean;
  source: DataFreshnessSource;
  lastUpdated: string;
  coords: { x: number; y: number };
}

export interface WardBay {
  id: string;
  code: string;
  wing: "Cardiac ICU" | "General Ward" | "Emergency";
  status: "Available" | "Occupied" | "Cleaning" | "Reserved";
  patientAlias?: string;
  notes?: string;
  position: { top: string; left: string };
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospitalId: string;
  hospitalName: string;
  experienceYears: number;
  fee: string;
  languages: string[];
  nextSlot: string;
  slots: string[];
  queueNumber: number;
  estWaitMins: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  hospitalName: string;
  date: string;
  slot: string;
  type: "In-Person OPD" | "Tele-Consult";
  status: "Requested" | "Confirmed" | "Checked In" | "Completed" | "Cancelled";
  tokenNumber: string;
}

export interface HealthPassport {
  patientId: string;
  fullName: string;
  age: number;
  sex: string;
  bloodGroup: string;
  organDonor: boolean;
  emergencySummary: string;
  allergies: { id: string; allergen: string; severity: "Critical" | "Moderate" | "Mild" }[];
  conditions: { id: string; name: string; status: string; since: string }[];
  medications: { id: string; name: string; dosage: string; schedule: string; active: boolean }[];
  emergencyContacts: { id: string; name: string; relation: string; phone: string; autoNotify: boolean }[];
  lastSynced: string;
  qrToken: string;
  qrActive: boolean;
  qrExpiresAt: string;
}

export interface MedicalDocument {
  id: string;
  title: string;
  category: "Discharge Summary" | "Lab Report" | "Imaging" | "Prescription";
  uploadedAt: string;
  sourceHospital: string;
  extractionStatus: "Pending Review" | "Patient Confirmed";
  extractedFields: {
    diagnosis?: string;
    attendingPhysician?: string;
    followUpDate?: string;
    medications?: string[];
    keyMetrics?: string[];
  };
}

export interface Prescription {
  id: string;
  medication: string;
  genericName: string;
  dosage: string;
  frequency: string;
  prescribedBy: string;
  hospital: string;
  startDate: string;
  endDate: string;
  refillsLeft: number;
  status: "Active" | "Completed" | "Paused";
  nextDoseTime: string;
  takenToday: boolean;
  instructions: string;
}

export interface CareTimelineEvent {
  id: string;
  date: string;
  phase: string;
  title: string;
  clinician: string;
  category: "Acute Care" | "Consult" | "Pharmacy" | "Telemetry" | "Follow-Up";
  status: "Completed" | "In Progress" | "Scheduled";
  summary: string;
  metrics?: { label: string; value: string }[];
  pills?: string[];
}

export interface CareGapItem {
  id: string;
  title: string;
  ruleReason: string;
  dueLabel: string;
  severity: "Overdue" | "Due Soon" | "On Track";
  resolved: boolean;
  actionRoute: string;
}

export interface SosAlert {
  id: string;
  patientName: string;
  patientAge: number;
  careBridgeId: string;
  symptoms: string;
  hospitalName: string;
  etaLabel: string;
  vitals: { hr: number; spo2: number; bp: string };
  bloodGroup: string;
  allergies: string[];
  status: "standby" | "triggered" | "acknowledged" | "attending" | "resolved" | "cancelled";
  triggeredAt: string;
  priority: "Critical" | "Urgent";
}

export interface MedicineListing {
  id: string;
  brandName: string;
  genericName: string;
  strength: string;
  form: string;
  pharmacyId: string;
  pharmacyName: string;
  pharmacyAddress: string;
  distanceKm: number;
  open24h: boolean;
  deliveryAvailable: boolean;
  stockStatus: "In Stock" | "Low Stock" | "Out of Stock";
  unitsRemaining: number;
  estPrice: string;
  sku: string;
  source: DataFreshnessSource;
  lastUpdated: string;
}

export interface AvailabilityRequest {
  id: string;
  patientName: string;
  medicineName: string;
  pharmacyName: string;
  pickupWindow: string;
  requestedAt: string;
  status: "Pending Confirmation" | "Confirmed Available" | "Alternative Suggested";
  note?: string;
}

export interface GovernmentScheme {
  id: string;
  name: string;
  shortCode: string;
  coverage: string;
  summary: string;
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  officialUrl: string;
  category: "National" | "State" | "Maternal & Child" | "Senior Care";
}

export interface CaregiverMember {
  id: string;
  name: string;
  relation: string;
  roleBadge: "Primary" | "Family" | "Clinician" | "Support";
  avatar: string;
  permissions: {
    viewVitals: boolean;
    receiveSos: boolean;
    manageAppointments: boolean;
    viewMedications: boolean;
  };
  expiresAt: string;
  active: boolean;
}

export interface ReferralItem {
  id: string;
  patientName: string;
  fromClinician: string;
  department: string;
  direction: "Incoming" | "Outgoing";
  urgency: "Priority" | "Routine";
  summary: string;
  receivedAgo: string;
  status: "Sent" | "Accepted" | "Declined" | "Appointment Scheduled" | "Completed";
}

export interface DischargePlan {
  id: string;
  patientName: string;
  mrn: string;
  room: string;
  procedure: string;
  dayPostOp: number;
  tasks: { id: string; title: string; detail: string; done: boolean }[];
  followUpDate: string;
  followUpSlot: string;
  pharmacySynced: boolean;
}

export interface ChwAssignment {
  id: string;
  patientName: string;
  category: "Postpartum" | "Follow-up" | "Chronic Care";
  visitTime: string;
  address: string;
  focusNote: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Escalated";
  lastVitals?: { bp: string; spo2: string };
}

