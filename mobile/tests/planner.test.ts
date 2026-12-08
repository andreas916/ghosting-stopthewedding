import {validatePlanner} from '../src/utils/validators';
const good={region:'Wilayah Demo',date:'2026-12-05',start:'08:00',end:'12:00',budget:'50000'};
test('valid itinerary preferences include zero ticket budget',()=>{expect(validatePlanner(good)).toEqual({});expect(validatePlanner({...good,budget:'0'})).toEqual({});});
test('impossible calendar dates are rejected',()=>{expect(validatePlanner({...good,date:'2026-02-30'}).date).toBeTruthy();expect(validatePlanner({...good,date:'2026-13-01'}).date).toBeTruthy();});
test('same-day itinerary cannot end before or at start',()=>{for(const end of ['07:59','08:00','25:00'])expect(validatePlanner({...good,end}).end).toBeTruthy();});
test('budget is bounded integer currency, region required',()=>{for(const budget of ['-1','50.000','500.5','100000001',''])expect(validatePlanner({...good,budget}).budget).toBeTruthy();expect(validatePlanner({...good,region:' '}).region).toBeTruthy();});

test('manual travel is optional and accepts 1–720 whole minutes', () => {
  for (const manualTravel of ['', '1', '45', '720']) expect(validatePlanner({...good,manualTravel})).toEqual({});
  for (const manualTravel of ['0', '7.5', '-1', '721', ' ']) expect(validatePlanner({...good,manualTravel}).manualTravel).toBeTruthy();
});
