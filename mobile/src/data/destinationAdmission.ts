import type {Destination} from '../types';

type Admission = {
  amount: number;
  audience?: string;
  source?: `https://${string}`;
};

// Published ticket references for the catalogue. Itinerary calculations use the API's cost.
const publishedAdmission: Readonly<Partial<Record<string, Admission>>> = {
  gstdest00000003: {
    amount: 0,
    source: 'https://museum.kemenbud.go.id/museum/profile/museum%2Bbetawi',
  },
  gstdest00000007: {
    amount: 20000,
    audience: 'Dewasa dan mahasiswa domestik',
    source: 'https://www.kai.id/heritage/museum/bangunan-bersejarah-lawang-sewu',
  },
  gstdest00000032: {
    amount: 5000,
    source: 'https://museum.kemenbud.go.id/museum/profile/museum%2B%2Bprasasti',
  },
  gstdest00000042: {
    amount: 0,
    source: 'https://wkmdisbuddiy.jogjaprov.go.id/museum/index?id=39',
  },
};

export function destinationAdmission(destination: Pick<Destination, 'id' | 'cost' | 'is_demo' | 'admission_source' | 'admission_audience'>): Admission | undefined {
  if (destination.cost != null) {
    const source = destination.admission_source;
    return {
      amount: destination.cost,
      audience: destination.admission_audience ?? undefined,
      source: source?.startsWith('https://') ? source as `https://${string}` : undefined,
    };
  }
  if (!destination.is_demo) return publishedAdmission[destination.id];
}
