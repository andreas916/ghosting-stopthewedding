export const travelQuizzes = [
  {tag: 'sejarah', id: 'museum-history-vocabulary', title: 'Museum dan Sejarah'},
  {tag: 'alam', id: 'beach-river-vocabulary', title: 'Pantai dan Sungai'},
  {tag: 'budaya', id: 'crafts-traditions-vocabulary', title: 'Kerajinan dan Tradisi'},
  {tag: '', id: 'travel-vocabulary', title: 'Kosakata Wisata Umum'},
] as const;

export function selectTravelQuizzes(tags: string[], liveIds: string[]) {
  const thematic = travelQuizzes.find(quiz => tags.includes(quiz.tag) && liveIds.includes(quiz.id));
  const general = travelQuizzes[3];
  return [...(thematic ? [thematic] : []), ...(liveIds.includes(general.id) ? [general] : [])];
}

// BatasKu has no destination ID field. These exact records map to the three GHOSTING locations.
const byDestination: Readonly<Record<string, readonly string[]>> = {
  gstdest00000012: ['2rnopgex4h0c35p', 'p4e3uyvfzxno5e7'],
  gstdest00000040: ['yy70s0q3ofjslho', 'emcq3y4ko38ujfj'],
  gstdest00000041: ['z198yt42v3ha3lk', 'fmakiflw3jhni59'],
};

const noFoodIds: readonly string[] = [];
export const foodIdsForDestination = (id: string) => byDestination[id] ?? noFoodIds;

export function foodFilter(ids: readonly string[]) {
  return ids.map(id => 'id=' + JSON.stringify(id)).join(' || ');
}
