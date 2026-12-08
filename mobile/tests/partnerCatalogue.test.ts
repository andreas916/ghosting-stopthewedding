import {foodFilter,foodIdsForDestination,selectTravelQuizzes} from '../src/utils/partnerCatalogue';

test('only displays live quizzes and keeps general travel as a fallback',()=>{
  expect(selectTravelQuizzes(['sejarah','budaya'],['travel-vocabulary']).map(q=>q.id))
    .toEqual(['travel-vocabulary']);
  expect(selectTravelQuizzes(['budaya','sejarah'],['crafts-traditions-vocabulary','museum-history-vocabulary','travel-vocabulary']).map(q=>q.id))
    .toEqual(['museum-history-vocabulary','travel-vocabulary']);
  expect(selectTravelQuizzes(['alam'],[])).toEqual([]);
});

test.each([
  [['budaya', 'sejarah', 'kuliner'], 'museum-history-vocabulary'],
  [['budaya', 'alam'], 'beach-river-vocabulary'],
  [['budaya'], 'crafts-traditions-vocabulary'],
])('matches a live thematic quiz to destination categories %j', (categories, thematicId)=>{
  const ids = [
    'food-vocabulary', 'greetings', 'travel-vocabulary',
    'crafts-traditions-vocabulary', 'beach-river-vocabulary', 'museum-history-vocabulary',
  ];
  expect(selectTravelQuizzes(categories, ids).map(q=>q.id)).toEqual([thematicId,'travel-vocabulary']);
});

test('uses exact BatasKu IDs and has no generic meals for unmapped destinations',()=>{
  expect(foodIdsForDestination('gstdest00000040')).toEqual(['yy70s0q3ofjslho','emcq3y4ko38ujfj']);
  expect(foodIdsForDestination('unknown')).toEqual([]);
  expect(foodFilter(foodIdsForDestination('gstdest00000040')))
    .toBe('id="yy70s0q3ofjslho" || id="emcq3y4ko38ujfj"');
});
