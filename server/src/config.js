// Centralized configuration
// Exports values derived from environment variables with safe defaults for development.

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

if (!process.env.JWT_SECRET) {
  // Friendly warning so developers know to set a real secret in production
  // This will print to server console on startup when JWT_SECRET is missing.
  // Keep the message short and actionable.
  // eslint-disable-next-line no-console
  console.warn('WARNING: JWT_SECRET is not set. Using default development secret. Set JWT_SECRET in production.');
}

module.exports = {
  JWT_SECRET,
};
