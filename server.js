'use strict';

const express = require('express');
const { nextState } = require('./trafficlight');

const app = express();

app.get('/api/welcome', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Traffic-Light!',
    status: 'success',
  });
});

app.get('/api/trafficlight/:state/next', (req, res) => {
  try {
    res.status(200).json({
      state: nextState(req.params.state),
      status: 'success',
    });
  } catch (error) {
    if (!(error instanceof RangeError)) {
      throw error;
    }

    res.status(400).json({
      message: error.message,
      status: 'error',
    });
  }
});

const port = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Traffic light API listening on port ${port}`);
  });
}

module.exports = app;
