export default ({ env }) => ({
  auth: {
    secret: env('ADMIN_JWT_SECRET', 'christheart-admin-jwt-secret'),
  },
  apiToken: {
    salt: env('API_TOKEN_SALT', 'christheart-api-token-salt'),
  },
  transfer: {
    token: {
      salt: env('TRANSFER_TOKEN_SALT', 'christheart-transfer-token-salt'),
    },
  },
});
