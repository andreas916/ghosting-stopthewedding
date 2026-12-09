import AsyncStorage from '@react-native-async-storage/async-storage';
import {readPartnerFeed} from '../src/services/partnerCache';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'));

const concepts = 'https://pace.example/api/concepts';
const materials = 'https://pace.example/api/concepts/travel-vocabulary/materials';
const foodQuery = 'https://batasku.example/api/foods?filter=dest-a';
const read = (url: string, load: () => Promise<unknown>) => readPartnerFeed<{id: string}>(url, load);
const feed = (id: string) => ({items: [{id}]});
const fail = (status?: number) => () => Promise.reject(Object.assign(new Error('Upstream unavailable'), {status}));

beforeEach(() => AsyncStorage.clear());
afterEach(() => jest.restoreAllMocks());

test.each([concepts, materials, foodQuery])('serves a recent last success for %s and refreshes when the partner recovers', async (url) => {
  const now = jest.spyOn(Date, 'now').mockReturnValue(1234);
  expect(await read(url, async () => feed('last'))).toEqual(feed('last'));
  now.mockReturnValue(1235);
  expect(await read(url, fail(503))).toEqual({...feed('last'), cachedAt: 1234});
  expect(await read(url, async () => feed('new'))).toEqual(feed('new'));
  expect(await read(url, fail())).toEqual({...feed('new'), cachedAt: 1235});
});

test('isolates the feed by URL including the food filter and material id', async () => {
  await read(foodQuery, async () => feed('food'));
  await read(materials, async () => feed('lesson'));
  for (const other of [concepts, foodQuery.replace('dest-a', 'dest-b'), materials.replace('travel', 'history')]) {
    await expect(read(other, fail(429))).rejects.toThrow('Upstream unavailable');
  }
});

test('expires fallback after 24 hours and removes it after an authoritative error', async () => {
  const now = jest.spyOn(Date, 'now').mockReturnValue(10000);
  await read(concepts, async () => feed('old'));
  now.mockReturnValue(10000 + 24 * 60 * 60 * 1000);
  await expect(read(concepts, fail(503))).rejects.toThrow('Upstream unavailable');

  await read(concepts, async () => feed('new'));
  await expect(read(concepts, fail(404))).rejects.toMatchObject({status: 404});
  await expect(read(concepts, fail())).rejects.toThrow('Upstream unavailable');
});

test('keeps the last usable payload after malformed responses, including empty valid collections', async () => {
  await read(concepts, async () => feed('old'));
  for (const value of [{unexpected: true}, {items: [null]}]) {
    expect((await read(concepts, async () => value)).items).toEqual([{id: 'old'}]);
  }
  expect(await read(concepts, async () => ({items: []}))).toEqual({items: []});
  expect((await read(concepts, fail())).items).toEqual([]);
});

test('coalesces overlapping reads and returns the live feed even if persistence fails', async () => {
  jest.spyOn(AsyncStorage, 'setItem').mockRejectedValueOnce(new Error('Storage full'));
  const load = jest.fn(async () => feed('live'));
  expect(await Promise.all([read(concepts, load), read(concepts, load)])).toEqual([feed('live'), feed('live')]);
  expect(load).toHaveBeenCalledTimes(1);
  await expect(read(concepts, fail())).rejects.toThrow('Upstream unavailable');
});
