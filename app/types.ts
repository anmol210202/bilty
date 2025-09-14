// app/types.ts

export interface Party {
  name: string;
  address: string;
  phone: string;
}

export interface Good {
  description: string;
  actualWt: string;
  chargedWt: string;
  packing?: string;
  rate?: string;
}

export interface Consignment {
  biltyNo: string;
  date: string;
  from: string;
  to: string;
  consigner: Party;
  consignee: Party;
  gstPaidBy: "consignor" | "consignee" | "transporter";
  lorryNo: string;
  invoiceNo: string;
  invoiceDate: string;
  basis: "to-pay" | "paid" | "tbb";
  packing: string;
  packages: string;
  goods: Good[];
  freight: string;
  biltyCharges: string;
  labour?: string;
  gstCharges?: string;
  grandTotal: number;
  advance: string;
  balance: number;
}
