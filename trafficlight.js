const states = ['red', 'red-yellow', 'green', 'yellow'];

function nextState(current) {
  const currentIndex = states.indexOf(current);
  if (currentIndex === -1) {
    throw new RangeError(`Unknown traffic light state: ${current}`);
  }

  return states[(currentIndex + 1) % states.length];
}

module.exports = { nextState };
