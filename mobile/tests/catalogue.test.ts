import {destinationAdmission} from '../src/data/destinationAdmission';
import {catalogueCategories, filterCatalogue} from '../src/utils/catalogue';

const destinations = [
  {name: 'Museum Betawi', region: 'Jakarta', description: '', story: 'Tradisi pengantin', categories: ['budaya', 'sejarah'], hidden_gem: true},
  {name: 'Museum Tekstil', region: 'Jakarta', description: '', story: 'Wastra', categories: ['budaya'], hidden_gem: true},
  {name: 'Pantai Sanur', region: 'Denpasar', description: '', story: 'Pesisir', categories: ['budaya', 'alam'], hidden_gem: false},
  {name: 'Tukad Bindu', region: 'Denpasar', description: '', story: 'Alam kota', categories: ['budaya', 'alam'], hidden_gem: true},
];

test('category choices reflect the selected city and omit tags shared by every result', () => {
  expect(catalogueCategories(destinations)).toEqual(['alam', 'sejarah']);
  expect(catalogueCategories(destinations.filter(destination => destination.region === 'Jakarta'))).toEqual(['sejarah']);
  expect(catalogueCategories([])).toEqual([]);
});

test('category filters exclude non-matches and combine with search and hidden gem', () => {
  expect(filterCatalogue(destinations, {category: 'alam', query: '', hidden: false}).map(destination => destination.name))
    .toEqual(['Pantai Sanur', 'Tukad Bindu']);
  expect(filterCatalogue(destinations, {category: 'alam', query: '  ALAM KOTA  ', hidden: true}).map(destination => destination.name))
    .toEqual(['Tukad Bindu']);
  expect(filterCatalogue(destinations, {category: 'kuliner', query: '', hidden: false})).toEqual([]);
});

test('published ticket references distinguish free admission from unknown prices and defer to API prices', () => {
  const betawi = {id: 'gstdest00000003', cost: null, is_demo: false};
  expect(destinationAdmission(betawi)).toMatchObject({amount: 0, source: expect.stringContaining('kemenbud.go.id')});
  expect(destinationAdmission({...betawi, cost: 12000})).toEqual({amount: 12000});
  expect(destinationAdmission({...betawi, id: 'unknown'})).toBeUndefined();
  expect(destinationAdmission({...betawi, is_demo: true})).toBeUndefined();
});
