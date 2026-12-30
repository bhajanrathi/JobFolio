import express from 'express';
import Job from '../models/Job.js';
import authenticateToken from '../middlewares/authMiddleware.js';
const router = express.Router();

router.use(authenticateToken);

router.get('/', async (req, res) => {
    try {
        let jobs = await Job.find({ userId: req.user.id });
        return res.json(jobs);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        let job = new Job(req.body);
        console.log(req.user);
        job.userId = req.user.id;
        await job.save();
        return res.status(201).json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        let job = await Job.findOne({ _id: req.params.id, userId: req.user.id });
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const {_id, userId, ...allowedUpdates} = req.body;
    try {
        let job = await Job.findOneAndUpdate({ _id : req.params.id, userId: req.user.id }, { $set: allowedUpdates }, { returnDocument: 'after', runValidators: true });
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.status(200).json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

});

router.delete('/:id', async (req, res) => {
    try {
        let job = await Job.findOneAndDelete({ _id : req.params.id, userId: req.user.id });
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.status(200).json({ "message": 'Deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default router;