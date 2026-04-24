import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        let userFound = await User.findOne({ email: req.body.email });
        if (userFound) return res.status(400).json({ message: "User already exists!" });
        let user = new User(req.body);
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        await user.save();
        return res.status(201).json(token);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})

router.post('/login', async (req, res) => {
    try {
        let user = await User.findOne({ email: req.body.email }).select('+password');
        if (!user) return res.status(400).json({ message: "User not found!" });
        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid password!" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        return res.status(200).json(token);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
})

export default router;