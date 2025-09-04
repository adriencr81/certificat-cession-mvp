export interface Certificate {
  id?: string;
  email: string;
  phone?: string;
  
  // Données vendeur
  seller_name: string;
  seller_address: string;
  seller_birth_date: string;
  seller_birth_place: string;
  
  // Données acheteur
  buyer_name: string;
  buyer_address: string;
  buyer_birth_date: string;
  buyer_birth_place: string;
  
  // Données véhicule
  vehicle_brand: string;
  vehicle_model: string;
  vehicle_year: number;
  license_plate: string;
  vehicle_vin?: string;
  mileage: number;
  sale_price: number;
  sale_date: string;
  
  // Consentements & business
  lead_consent?: boolean;
  payment_status?: 'pending' | 'paid' | 'failed';
  stripe_payment_id?: string;
  pdf_generated_at?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FormStep {
  step: number;
  title: string;
  isCompleted: boolean;
}

export interface Lead {
  id?: string;
  certificate_id: string;
  email: string;
  phone?: string;
  vehicle_info: {
    brand: string;
    model: string;
    year: number;
    price: number;
  };
  location: string;
  lead_type: string[];
  created_at?: string;
}