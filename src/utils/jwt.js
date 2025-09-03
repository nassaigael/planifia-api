import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

export const signToken = (payload, opts={}) => jwt.sign(payload, SECRET, { expiresIn: '7d', ...opts });
export const verifyToken = (token) => jwt.verify(token, SECRET);
