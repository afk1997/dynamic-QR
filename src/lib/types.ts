export interface Profile {
  id: string;
  email: string;
  display_name: string | null;
  created_at: string;
}

export interface QRCode {
  id: string;
  user_id: string;
  slug: string;
  destination_url: string;
  label: string | null;
  is_active: boolean;
  qr_color: string;
  bg_color: string;
  created_at: string;
  updated_at: string;
  scan_count?: number;
}

export interface ScanEvent {
  id: string;
  qr_code_id: string;
  scanned_at: string;
  ip_address: string | null;
  country: string | null;
  city: string | null;
  device_type: string | null;
  os: string | null;
  browser: string | null;
  user_agent: string | null;
}

export interface QRCodeFormData {
  destination_url: string;
  label: string;
  qr_color: string;
  bg_color: string;
}
