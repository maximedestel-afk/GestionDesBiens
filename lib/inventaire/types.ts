export type UserRole = "admin" | "operations" | "manager" | "menage" | "prestataire";

export interface Profile {
  id: string;
  email: string;
  fullName: string | null;
  role: UserRole;
}

export interface Property {
  id: string;
  reference: string;
  name: string | null;
  address: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PropertyDetails {
  propertyId: string;
  floor: string | null;
  hasElevator: boolean | null;
  floorElevatorNotes: string | null;
  accessVideoUrl: string | null;
  trashRoomUrl: string | null;
  trashRoomNotes: string | null;
  accessCodeClient: string | null;
  accessCodeCleaning: string | null;
  accessCodeBackup: string | null;
  wifiNetwork: string | null;
  wifiCode: string | null;
  wifiPtoNumber: string | null;
  wifiPtoNotes: string | null;
  wifiNotes: string | null;
  edfNotes: string | null;
  clientReference: string | null;
  edfPrm: string | null;
  syndicName: string | null;
  syndicPhone: string | null;
  syndicEmail: string | null;
  syndicLotNumber: string | null;
  syndicNotes: string | null;
  comment: string | null;
  lockType: "cle" | "connectee" | null;
  lockStaticCodesNotes: string | null;
  keyContentType: "cle" | "cle_vigik" | "autre" | null;
  keyContentDetail: string | null;
  keySetNote: string | null;
}

export interface PropertyOwner {
  propertyId: string;
  lastName: string | null;
  firstName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  birthDate: string | null;
  birthPlace: string | null;
  nationality: string | null;
  passportNumber: string | null;
  isCompany: boolean | null;
  companyName: string | null;
  companyLegalForm: string | null;
  companyCapital: string | null;
  companyAddress: string | null;
  companySiren: string | null;
  companyRcsCity: string | null;
  companyRepresentedBy: string | null;
  companyRole: string | null;
  notes: string | null;
  leaseStartDate: string | null;
  leaseInitialTerm: string | null;
  leaseRenewalTerm: string | null;
  leaseRentFreePeriod: string | null;
  leaseTenantCompany: string | null;
  leaseTenantDirector: string | null;
  leaseTenantNotes: string | null;
  leaseSpecialClause1: string | null;
  leaseSpecialClause2: string | null;
  leaseTenantTerminationDelay: string | null;
  leaseTenantNotice: string | null;
  leaseOwnerTerminationDelay: string | null;
  leaseOwnerNotice: string | null;
  leaseKeyCount: string | null;
  leaseNotes: string | null;
  autoTransferSetUp: boolean | null;
  ribNotes: string | null;
  rcpNotes: string | null;
  rentType: "fixe" | "variable" | "fixe_variable" | null;
  rentNotes: string | null;
  rentAmount: number | null;
  /** Commission (%) — sans objet pour un loyer fixe. */
  commissionPercent: number | null;
  chargesAmount: number | null;
  otherAmountLabel: string | null;
  otherAmount: number | null;
}

/** Un propriétaire déjà renseigné sur un autre bien — sert au "réutiliser
 * un propriétaire existant" dans l'onglet Propriétaire. */
export interface OwnerDirectoryEntry {
  propertyId: string;
  propertyReference: string;
  lastName: string | null;
  firstName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  birthDate: string | null;
  birthPlace: string | null;
  nationality: string | null;
  passportNumber: string | null;
  isCompany: boolean | null;
  companyName: string | null;
  companyLegalForm: string | null;
  companyCapital: string | null;
  companyAddress: string | null;
  companySiren: string | null;
  companyRcsCity: string | null;
  companyRepresentedBy: string | null;
  companyRole: string | null;
}

export interface PropertyFinanceSettings {
  propertyId: string;
  /** Références VRPlatform de listings supplémentaires correspondant au même
   * bien (ex. "14ECO 1", "14ECO 2"), à additionner à celui trouvé
   * automatiquement par la référence du bien — pour les biens répartis sur
   * plusieurs listings. */
  extraVrplatformReferences: string[];
}

export interface PropertyAgencement {
  propertyId: string;
  capacity: number | null;
  surface: number | null;
}

export type HotWaterProduction = "individuelle" | "collective";
export type HeatingProduction = "individuelle" | "collective" | "autre";

export interface PropertyWaterElec {
  propertyId: string;
  hotWaterProduction: HotWaterProduction | null;
  hasGas: boolean | null;
  heatingProduction: HeatingProduction | null;
  heatingProductionNotes: string | null;
}

export interface ApiKey {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  createdByEmail: string | null;
  lastUsedAt: string | null;
  revokedAt: string | null;
}

export interface CleaningProvider {
  id: string;
  name: string;
  lastName: string | null;
  firstName: string | null;
  email: string | null;
  phone: string | null;
}

export interface PropertyData {
  propertyId: string;
  cleaningProviderId: string | null;
  guestyListingId: string | null;
  cleaningRate: number | null;
  guestyCleaningFee: number | null;
  guestyRegistrationNumber: string | null;
  guestyLastSyncedAt: string | null;
  guestyLastSyncError: string | null;
  bonusFdPercent: number | null;
  bonusEciPercent: number | null;
}

export type KeyType = "guest" | "menage" | "backup" | "autre";
export type KeyLocation = "boite_a_cle" | "locker" | "autre";

export interface PropertyKey {
  id: string;
  propertyId: string;
  name: string | null;
  notes: string | null;
  keyType: KeyType | null;
  keyTypeDetail: string | null;
  location: KeyLocation | null;
  locationDetail: string | null;
  boxLocation: string | null;
  boxCode: string | null;
  lockerAddress: string | null;
  lockerCode: string | null;
  position: number;
}

export type PlatformType = "airbnb" | "booking" | "vrbo" | "hopper" | "autre";

export interface PropertyPlatform {
  id: string;
  propertyId: string;
  platformType: PlatformType;
  platformTypeDetail: string | null;
  listingName: string | null;
  reference: string | null;
  url: string | null;
  notes: string | null;
  position: number;
}

export type ElementSection = "water_elec" | "notes" | "photos" | "cles" | "owner_documents" | "documents" | "defauts";

export interface PropertyElement {
  id: string;
  propertyId: string;
  section: ElementSection;
  name: string;
  notes: string | null;
  url: string | null;
  position: number;
}

export interface Room {
  id: string;
  propertyId: string;
  name: string;
  description: string | null;
  position: number;
}

export type BedType = "double" | "queen" | "king" | "sofa_bed" | "lit_bebe" | "autre";

export interface RoomBed {
  id: string;
  propertyId: string;
  roomId: string;
  bedType: BedType;
  bedTypeDetail: string | null;
  position: number;
}

export interface Equipment {
  id: string;
  propertyId: string;
  roomId: string;
  name: string;
  brand: string | null;
  warranty: string | null;
  model: string | null;
  serialNumber: string | null;
  dryingFunction: boolean;
  videoLink: string | null;
  notes: string | null;
  position: number;
}

export const INVENTORY_CATEGORIES = [
  "Cuisine",
  "Petit EM",
  "Literie",
  "Salle de bain",
  "Produits d'entretien",
  "Sécurité",
  "Divers",
] as const;

export type InventoryCategory = string;

export interface InventoryCategoryRow {
  id: string;
  propertyId: string;
  name: string;
  position: number;
}

export type ItemCondition = "Bon" | "Usé" | "À remplacer";

export interface InventoryItem {
  id: string;
  propertyId: string;
  category: InventoryCategory;
  name: string;
  inStock: number;
  target: number | null;
  isTableware: boolean;
  bedMultiplier: number | null;
  effectiveTarget: number;
  gap: number;
  condition: ItemCondition;
  notes: string | null;
  position: number;
  stockUpdatedAt: string | null;
}

export type AttachmentEntityType =
  | "property"
  | "equipment"
  | "inventory_item"
  | "property_element"
  | "property_key"
  | "task";

export type AttachmentKind =
  | "access_video"
  | "wifi_contract"
  | "client_contract"
  | "edf_contract"
  | "lease_contract"
  | "visit_video"
  | "equipment_photo"
  | "equipment_reference_photo"
  | "inventory_item_photo"
  | "element_photo"
  | "key_set_photo"
  | "rib"
  | "rcp"
  | "wifi_pto_photo"
  | "trash_room"
  | "equipment_instruction_video"
  | "plan"
  | "key_photo"
  | "task_photo";

export interface Attachment {
  id: string;
  propertyId: string;
  entityType: AttachmentEntityType;
  entityId: string;
  kind: AttachmentKind;
  filePath: string;
  fileName: string;
  mimeType: string | null;
  sizeBytes: number | null;
  createdAt: string;
  url: string | null;
}

export interface ActivityLogEntry {
  id: string;
  propertyId: string;
  entityType: string;
  entityId: string | null;
  action: "create" | "update" | "delete";
  summary: string;
  actorEmail: string | null;
  createdAt: string;
}

export interface TaskComment {
  id: string;
  taskId: string;
  text: string;
  createdByEmail: string | null;
  createdAt: string;
}

export interface Task {
  id: string;
  propertyId: string;
  text: string;
  createdByEmail: string | null;
  createdAt: string;
  assignedTo: string | null;
  done: boolean;
  doneByEmail: string | null;
  doneAt: string | null;
  /** Date planifiée de l'intervention (YYYY-MM-DD), ou null si la tâche
   * n'est pas planifiée (comportement historique, avant l'ajout du
   * Planning). */
  scheduledDate: string | null;
  /** Heure de début (HH:MM), sans fuseau — l'heure locale de l'équipe. */
  startTime: string | null;
  /** Heure de fin (HH:MM), optionnelle même si scheduledDate est renseigné. */
  endTime: string | null;
  comments: TaskComment[];
}

export interface LeaseTemplateInfo {
  /** null tant qu'aucun modèle personnalisé n'a été envoyé : le modèle par défaut fourni avec l'application est alors utilisé. */
  filePath: string | null;
  originalFilename: string | null;
  uploadedByEmail: string | null;
  updatedAt: string | null;
  downloadUrl: string | null;
}

/** Un document joint sur la page Accès (instructions d'utilisation de
 * divers programmes, etc.), avec un titre. */
export interface AppDocument {
  id: string;
  title: string;
  notes: string | null;
  filePath: string;
  originalFilename: string;
  mimeType: string | null;
  sizeBytes: number | null;
  position: number;
  uploadedByEmail: string | null;
  createdAt: string;
  downloadUrl: string | null;
}
