import bcrypt from 'bcrypt';
export const hash = async (plain) => await bcrypt.hash(plain, 10);
export const compare = async (plain, hashed) => await bcrypt.compare(plain, hashed);
