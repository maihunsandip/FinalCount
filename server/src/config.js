// Centralized configuration
// Load `.env` in development and provide clear errors for missing production secrets.

if (process.env.NODE_ENV !== 'production') {
  // Load environment variables from server/.env when developing locally
  // dotenv is listed as a dependency in package.json
  /* eslint-disable global-require */
  require('dotenv').config();
  /* eslint-enable global-require */
}

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

if (!process.env.JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET must be set in production environment');
  }
  // eslint-disable-next-line no-console
  console.warn('WARNING: JWT_SECRET is not set. Using default development secret. Set JWT_SECRET in production.');
}

module.exports = {
  JWT_SECRET,
};
