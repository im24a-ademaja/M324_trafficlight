const request = require('supertest');
const app = require('./server');

test('GET /api/welcome returns the welcome message', async () => {
  const response = await request(app)
    .get('/api/welcome')
    .expect(200);

  expect(response.body).toEqual({
    message: 'Welcome to Traffic-Light!',
    status: 'success',
  });
});

test('GET /api/trafficlight/:state/next returns the next state', async () => {
  const response = await request(app)
    .get('/api/trafficlight/red/next')
    .expect(200);

  expect(response.body).toEqual({
    state: 'red-yellow',
    status: 'success',
  });
});

test('GET /api/trafficlight/:state/next rejects an unknown state', async () => {
  const response = await request(app)
    .get('/api/trafficlight/blue/next')
    .expect(400);

  expect(response.body.status).toBe('error');
});
