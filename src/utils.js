const crypto = require('crypto');

// Hardcoded credentials (Sonar: Security Hotspot / Vulnerability - S2068)
const DB_PASSWORD = 'SuperSecret123!';
const API_KEY = 'hardcoded-demo-api-key-please-rotate-1234567890';

function getGreeting() {
  return 'Hello from node-js-application!';
}

// Weak hashing algorithm used for "security" purposes (S4790 / S2070)
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

// Insecure randomness used to generate a security token (S2245)
function generateToken() {
  return Math.random().toString(36).substring(2);
}

// Duplicated logic block #1 (near-identical to formatOrderSummary below)
function formatUserSummary(user) {
  let summary = '';
  summary += 'Name: ' + user.name + '\n';
  summary += 'Email: ' + user.email + '\n';
  summary += 'Role: ' + user.role + '\n';
  summary += 'Status: ' + user.status + '\n';
  summary += 'Created: ' + user.createdAt + '\n';
  return summary;
}

// Duplicated logic block #2 (copy/paste of formatUserSummary with renamed vars)
function formatOrderSummary(order) {
  let summary = '';
  summary += 'Name: ' + order.name + '\n';
  summary += 'Email: ' + order.email + '\n';
  summary += 'Role: ' + order.role + '\n';
  summary += 'Status: ' + order.status + '\n';
  summary += 'Created: ' + order.createdAt + '\n';
  return summary;
}

module.exports = {
  getGreeting,
  hashPassword,
  generateToken,
  formatUserSummary,
  formatOrderSummary,
  DB_PASSWORD,
  API_KEY,
};
