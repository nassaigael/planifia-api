import prisma from '../prisma.js';
import { hash, compare } from '../utils/hash.js';
import { signToken } from '../utils/jwt.js';

const signup = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(400).json({ error: 'Email already in use' });
    const hashed = await hash(password);
    const user = await prisma.user.create({ data: { email, password: hashed } });


    const defaults = ['Food', 'Transport', 'Housing', 'Utilities', 'Other'];
    for (const name of defaults) {
        await prisma.category.create({ data: { name, userId: user.id } });
    }
    const token = signToken({ id: user.id });
    res.status(201).json({ token });
}

const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'email and password required' });
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const token = signToken({ id: user.id });
    res.json({ token });
}

const proifle  = async (req, res) => {
  const user = req.user;
  res.json({ id: user.id, email: user.email, createdAt: user.createdAt });
}

export {
    signup,
    login,
    proifle
}