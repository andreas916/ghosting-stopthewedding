import {createClient} from './clientCore';
import type {AuthResponse, CulturalEvent, Destination, Favorite, Page, Plan, Preferences, Recommendation, SavedPlan, Testimony} from '../types';
import type {BatasKuFood,PaceAnswer,PaceConcept,PaceMaterial,PaceResult,PaceSession} from './partnerTypes';
import {foodFilter} from '../utils/partnerCatalogue';

export const DEFAULT_API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://stw.stei.site/api';
let baseUrl = DEFAULT_API_URL;
export const getBaseUrl = () => baseUrl;
export const setBaseUrl = (url: string) => {baseUrl = url;};
type Options = {method?: string; body?: unknown; token?: string};
const raw = createClient(getBaseUrl);
const integrationUrl = process.env.EXPO_PUBLIC_INTEGRATION_URL?.trim();
const paceRead = createClient(() => integrationUrl || 'https://placeholder.stei.site/api');
const batasKuRead = createClient(() => 'https://apaaja.stei.fun/api');
const quizRequest = createClient(() => {
  if (!integrationUrl) throw new Error('Layanan sesi kuis belum dikonfigurasi.');
  return integrationUrl;
});
const paceReadPath = integrationUrl ? '/pace' : '';
export const request = <T,>(path: string, options: Options = {}): Promise<T> => raw(path,options) as Promise<T>;
export const api = {
  paceConcepts: () => paceRead(paceReadPath + '/concepts') as Promise<{items:PaceConcept[]}>,
  paceMaterials: (id: string) => paceRead(paceReadPath + `/concepts/${encodeURIComponent(id)}/materials`) as Promise<{items:PaceMaterial[]}>,
  startPaceQuiz: (id: string,token: string) => quizRequest('/pace/assessments',{method:'POST',body:{concept_id:id},token}) as Promise<PaceSession>,
  submitPaceQuiz: (id: string,answers:PaceAnswer[],token: string) => quizRequest(`/pace/assessments/${encodeURIComponent(id)}/submit`,{method:'POST',body:{answers},token}) as Promise<PaceResult>,
  batasKuFoods: (ids:readonly string[]) => batasKuRead(`/foods?perPage=100&filter=${encodeURIComponent(foodFilter(ids))}`) as Promise<Page<BatasKuFood>>,
  health: () => request<{status:string;service:string}>('/health'),
  destinations: () => request<Page<Destination>>('/ghosting/destinations?perPage=100'),
  destination: (id: string) => request<Destination>(`/ghosting/destinations/${encodeURIComponent(id)}`),
  recommendations: (interests: string[]) => request<{items:Recommendation[]}>('/ghosting/recommendations',{method:'POST',body:{interests}}),
  events: (date?: string, dataset?: 'real' | 'demo') => request<Page<CulturalEvent>>(`/ghosting/events?perPage=100${date?`&date=${encodeURIComponent(date)}`:''}${dataset?`&dataset=${dataset}`:''}`),
  login: (email: string,password: string) => request<AuthResponse>('/auth/auth-with-password',{method:'POST',body:{identity:email.trim(),password}}),
  register: (name: string,email: string,password: string) => request('/auth/records',{method:'POST',body:{name:name.trim(),email:email.trim(),password,passwordConfirm:password}}),
  refresh: (token: string) => request<AuthResponse>('/auth/auth-refresh',{method:'POST',token}),
  generate: (preferences: Preferences) => request<Plan>('/ghosting/itineraries/generate',{method:'POST',body:preferences}),
  save: (title: string, preferences: Preferences,token: string) => request<SavedPlan>('/ghosting/itineraries',{method:'POST',body:{title,preferences},token}),
  plans: (token: string) => request<Page<SavedPlan>>('/ghosting/itineraries?perPage=100',{token}),
  plan: (id: string,token: string) => request<SavedPlan>(`/ghosting/itineraries/${encodeURIComponent(id)}`,{token}),
  deletePlan: (id: string,token: string) => request(`/ghosting/itineraries/${encodeURIComponent(id)}`,{method:'DELETE',token}),
  reviews: (id: string) => request<Page<Testimony>>(`/ghosting/destinations/${encodeURIComponent(id)}/reviews?perPage=100`),
  myReviews: (token: string) => request<Page<Testimony>>('/ghosting/me/reviews?perPage=100',{token}),
  review: (id: string,body: object,token: string) => request<Testimony>(`/ghosting/destinations/${encodeURIComponent(id)}/review`,{method:'PUT',body,token}),
  report: (id: string,reason: string,token: string) => request(`/ghosting/reviews/${encodeURIComponent(id)}/reports`,{method:'POST',body:{reason},token}),
  favorites: (token: string) => request<Page<Favorite>>('/ghosting/favorites?perPage=100',{token}),
  favorite: (id: string,token: string) => request(`/ghosting/favorites/${encodeURIComponent(id)}`,{method:'PUT',token}),
  unfavorite: (id: string,token: string) => request(`/ghosting/favorites/${encodeURIComponent(id)}`,{method:'DELETE',token}),
};
