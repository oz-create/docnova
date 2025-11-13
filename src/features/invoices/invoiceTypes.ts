export interface PaymentDetails {
  paymentStatus: string | null;
  paidAmount: number;
  totalAmount: number;
  remainingAmount: number;
  paymentDate: string | null;
}

export interface Invoice {
  id: string;
  companyId: string;
  userId: string | null;
  customerName: string;
  supplierName: string;
  supplierId: string;
  supplierVat: string | null;
  status: string;
  invoiceNumber: string;
  taxExclusiveAmount: number;
  taxInclusiveAmount: number;
  lineExtensionAmount: number;
  payableAmount: number;
  allowanceTotalAmount: number | null;
  currency: string;
  createdTime: string; 
  localCreatedTime: string;
  issueDate: string;
  deliveryDate: string | null;
  dueDate: string | null;
  supplierCountryCode: string | null;
  supplierEndpoint: string | null;
  customerId: string | null;
  customerVat: string | null;
  customerEndpoint: string | null;
  customerCountryCode: string | null;
  typeCode: string | null;
  documentType: string;
  errorMessage: string | null;
  lastUpdatedTime: string;
  localLastUpdatedTime: string;
  type: string | null;
  idIncarcare: string | null;
  idDescarcare: string | null;
  source: string | null;
  sendViaPeppol: boolean;
  statusTime: string;
  fileName: string | null;
  ocrParser: string | null;
  paymentDetails: PaymentDetails | null;
}
