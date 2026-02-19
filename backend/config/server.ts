export default ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  app: {
    keys: env.array('APP_KEYS', ['christheart-key1', 'christheart-key2', 'christheart-key3', 'christheart-key4']),
  },
});
