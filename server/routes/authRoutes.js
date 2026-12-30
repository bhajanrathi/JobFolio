import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
const router = express.Router();

const getCredentials = (body = {}) => {
    const { email, password } = body;
    if (typeof email !== 'string' || typeof password !== 'string') return null;
    return { email: email.trim().toLowerCase(), password };
}

router.post('/register', async (req, res) => {
    try {
        const creds = getCredentials(req.body);
        if (!creds || !creds.email || creds.password.length < 8) {
            return res.status(400).json({ message: "Enter an email and a password of at least 8 characters" });
        }
        let userFound = await User.findOne({ email: req.body.email });
        if (userFound) return res.status(400).json({ message: "User already exists!" });
        const user = new User(creds);
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        await user.save();
        return res.status(201).json(token);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})

router.post('/login', async (req, res) => {
    try {
        const creds = getCredentials(req.body);
        if (!creds) return res.status(400).json({ message: "Invalid credentials" });

        const user = await User.findOne({ email: creds.email }).select('+password');
        if (!user) return res.status(400).json({ message: "User not found!" });
        const isMatch = await bcrypt.compare(creds.password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password!" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        return res.status(200).json(token);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})

export default router;