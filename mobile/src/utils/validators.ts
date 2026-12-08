export type PlannerFields={region:string;date:string;start:string;end:string;budget:string;manualTravel?:string};
export function validatePlanner(v:PlannerFields) {
  const errors:Partial<Record<keyof PlannerFields,string>>={};
  if(!v.region.trim())errors.region='Pilih daerah tujuan';
  const parsed=new Date(`${v.date}T12:00:00Z`);
  if(!/^\d{4}-\d{2}-\d{2}$/.test(v.date)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==v.date)errors.date='Gunakan tanggal valid dengan format YYYY-MM-DD';
  const time=/^([01]\d|2[0-3]):[0-5]\d$/;
  if(!time.test(v.start))errors.start='Gunakan format HH:mm';
  if(!time.test(v.end))errors.end='Gunakan format HH:mm';
  else if(time.test(v.start)&&v.end<=v.start)errors.end='Waktu selesai harus setelah mulai';
  if(!/^\d+$/.test(v.budget)||Number(v.budget)>100000000)errors.budget='Isi anggaran 0–100000000 tanpa tanda titik';
  if(v.manualTravel&&(!/^\d+$/.test(v.manualTravel)||Number(v.manualTravel)<1||Number(v.manualTravel)>720)) {
    errors.manualTravel='Masukkan 1–720 menit';
  }
  return errors;
}
