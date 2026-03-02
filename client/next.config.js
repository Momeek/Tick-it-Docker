module.exports = {
  webpackDevMiddleware: config => {
    config.watchOptions.poll = 300;
    return config;
  },
  env: {
    STRIPE_PUBLISHABLE_KEY: 'pk_test_81H4eK5SeZQvQn6Zkw03z78b',
    BASE_URL_DEV:'http://auth:3000',
    BASE_URL_PROD:'http://auth:3000',
  },
};
