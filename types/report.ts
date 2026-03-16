export type WasteType = "Rumah Tangga" | "Plastik" | "Organik" | "Campuran";

export type ReportStatus = "pending" | "scheduled" | "processing" | "completed";

export interface Report {
  id: number;
  user_id: number;
  title: string;
  description: string;
  waste_type: WasteType;
  photo: string;
  latitude: number;
  longitude: number;
  status: ReportStatus;
  created_at: string;
}

export interface CreateReportPayload {
  user_id: number;
  title: string;
  description: string;
  waste_type: WasteType;
  photo: string;
  latitude: number;
  longitude: number;
}
