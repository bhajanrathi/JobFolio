import express from 'express';
import Job from '../models/Job.js';
const router = express.Router();

router.get('/', async (req, res) => {
    try {
        let jobs = await Job.find({});
        return res.json(jobs);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        let job = new Job(req.body);
        await job.save();
        return res.status(201).json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});
router.put('/:id', async (req, res) => {
    try {
        let job = await Job.findByIdAndUpdate(req.params.id, { ...req.body }, { returnDocument: 'after', runValidators: true });
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.status(200).json(job);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }

});
router.delete('/:id', async (req, res) => {
    try {
        let job = await Job.findByIdAndDelete(req.params.id);
        if (!job) return res.status(404).json({ "message": "Job not found!" });
        return res.status(200).json({ "message": 'Deleted successfully' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
});

export default router;