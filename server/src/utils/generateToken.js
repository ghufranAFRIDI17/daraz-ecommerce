const jwt = require('jsonwebtoken');

const generateToken = (payloadOrUserId) => {
  const payload =
    payloadOrUserId && typeof payloadOrUserId === 'object'
      ? payloadOrUserId
      : { userId: payloadOrUserId };

  return jwt.sign(payload, process.env.JWT_SECRET || 'your_jwt_secret_key', {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

module.exports = generateToken;