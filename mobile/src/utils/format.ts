export const money = (value: number | null) => value === null ? 'Biaya belum diketahui' : value === 0 ? 'Gratis' : `Rp${value.toLocaleString('id-ID')}`;
export function localDate(offset = 0) {const d = new Date(); d.setDate(d.getDate() + offset); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function friendlyDate(value: string) {if (!value) return ''; return new Date(`${value}T12:00:00`).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});}
export const FLAG_LABELS: Record<string,string> = {biaya_transparan:'Biaya transparan',terawat:'Tempat terawat',petunjuk_jelas:'Petunjuk jelas',budaya_informatif:'Budaya informatif',biaya_tambahan:'Biaya tambahan',kebersihan:'Kebersihan',akses_sulit:'Akses sulit',petunjuk_membingungkan:'Petunjuk membingungkan'};
export const GREEN_FLAGS = ['biaya_transparan','terawat','petunjuk_jelas','budaya_informatif'];
export const RED_FLAGS = ['biaya_tambahan','kebersihan','akses_sulit','petunjuk_membingungkan'];
export const errorText = (error: unknown) => error instanceof Error ? error.message : 'Ada kendala. Silakan coba lagi.';
