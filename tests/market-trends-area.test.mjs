import assert from 'node:assert/strict';
import test from 'node:test';
import {stackedShareBands} from '../js/market-trends.mjs';

test('stacked composition totals 100 percent in observed years and breaks at missing years',()=>{
  const source=[{values:[70,null,35,0,100]},{values:[30,null,65,100,0]}];
  const [bottom,top]=stackedShareBands(source);
  assert.deepEqual(bottom.band,[{lo:0,hi:70},null,{lo:0,hi:35},{lo:0,hi:0},{lo:0,hi:100}]);
  assert.deepEqual(top.band,[{lo:70,hi:100},null,{lo:35,hi:100},{lo:0,hi:100},{lo:100,hi:100}]);
  assert.deepEqual(top.values,source[1].values);
});
test('an incomplete or empty slice does not become a fictitious 100 percent',()=>{
  const [first,second]=stackedShareBands([{values:[100,0]},{values:[null,0]}]);
  assert.deepEqual(first.band,[null,null]);
  assert.deepEqual(second.band,[null,null]);
});
