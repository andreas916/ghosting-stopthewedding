export type Destination = {
  id: string; name: string; region: string; description: string; categories: string[];
  cost: number | null; duration_minutes: number | null; open_time: string | null; close_time: string | null;
  schedule_available?: boolean; timezone?: string | null;
  latitude?: number | null; longitude?: number | null;
  admission_source?: string | null; admission_audience?: string | null;
  hidden_gem: boolean; curation_reason: string; story: string; etiquette: string;
  access_notes: string; information_updated_at: string; source: string; is_demo: boolean;
  experience_summary?: ExperienceSummary;
};
export type ExperienceSummary = {total_reviews: number; green_flags: Record<string, number>; red_flags: Record<string, number>; latest_visited_on: string | null};
export type User = {id: string; name: string; email: string};
export type AuthResponse = {token: string; record: User};
export type Preferences = {region: string; date: string; start_time: string; end_time: string; budget: number; mode: 'car' | 'motorcycle' | 'walking'; start_location_id: string; end_location_id?: string; interests: string[]; must_visit_ids: string[]; event_ids: string[]; allow_estimates?: boolean; manual_travel_minutes?: number};
export type Agenda = {
  destination_id: string; destination_name: string; start_time: string; end_time: string;
  travel_minutes: number; travel_source?: string; waiting_minutes: number; cost: number | null;
  event_name: string | null; planning_notes?: string[]; visit_source?: string | null; snapshot: Destination;
};
export type Plan = {
  date: string; status: string; agenda: Agenda[]; total_known_cost: number; estimated_finish_time: string;
  budget: number; start_location_id?: string; end_location_id?: string | null; return_travel_minutes?: number | null; return_travel_source?: string | null; warnings: string[]; empty_reasons?: string[];
  unscheduled: {destination_id?: string; event_id?: string; name?: string; reason: string}[]; is_demo: boolean;
};
export type SavedPlan = {id: string; title: string; preferences: Preferences; plan: Plan};
export type Testimony = {id: string; destination_id: string; text: string; visited_on: string; green_flags: string[]; red_flags: string[]; status: string};
export type CulturalEvent = {id: string; name: string; destination_id: string; date: string; start_time: string; end_time: string; cost: number | null; description: string; source: string; is_demo: boolean};
export type Favorite = {id: string; destination_id: string; destination: Destination | null; available: boolean};
export type Recommendation = {destination: Destination; reasons: string[]; score: number; experience_summary: ExperienceSummary};
export type Page<T> = {items: T[]; totalItems: number};
