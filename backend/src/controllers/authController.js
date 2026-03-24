import { createUser, findUserByEmail } from '../models/userModel.js';
import { comparePassword, hashPassword, signToken } from '../utils/auth.js';

export const register = async (req, res, next) => {
  try {
    const { name, email, password, role = 'citizen' } = req.body;
    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const passwordHash = await hashPassword(password);
    const user = await createUser({ name, email, passwordHash, role });
    const token = signToken(user);
    return res.status(201).json({ user, token });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await findUserByEmail(email);

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await comparePassword(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user);
    return res.json({
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
      token,
    });
  } catch (error) {
    return next(error);
  }
};
