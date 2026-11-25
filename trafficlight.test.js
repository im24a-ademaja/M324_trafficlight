const { nextState } = require('./trafficlight');

test.each([
  ['red', 'red-yellow'],
  ['red-yellow', 'green'],
  ['green', 'yellow'],
  ['yellow', 'red'],
])('%s advances to %s', (current, expected) => {
  expect(nextState(current)).toBe(expected);
});

test('rejects an unknown state', () => {
  expect(() => nextState('blue')).toThrow(RangeError);
});
