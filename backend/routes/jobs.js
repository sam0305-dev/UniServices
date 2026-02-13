const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Proposal = require('../models/Proposal');
const { protect } = require('../middleware/auth');

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, description, category, budget, budgetType, deadline, tags } = req.body;

        const job = await Job.create({
            client: req.user._id,
            title,
            description,
            category,
            budget,
            budgetType: budgetType || 'Fixed',
            deadline,
            tags: tags || []
        });

        res.status(201).json({
            success: true,
            job
        });
    } catch (error) {
        console.error('Create job error:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating job'
        });
    }
});

// @route   GET /api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { category, search, minBudget, maxBudget } = req.query;
        let query = { status: 'open' };

        if (category && category !== 'All') {
            query.category = category;
        }

        if (search) {
            query.$text = { $search: search };
        }

        if (minBudget || maxBudget) {
            query.budget = {};
            if (minBudget) query.budget.$gte = Number(minBudget);
            if (maxBudget) query.budget.$lte = Number(maxBudget);
        }

        const jobs = await Job.find(query)
            .populate('client', 'name profilePhoto')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });
    } catch (error) {
        console.error('Get jobs error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching jobs'
        });
    }
});

// @route   GET /api/jobs/:id
// @desc    Get single job
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate('client', 'name profilePhoto university major');

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        res.status(200).json({
            success: true,
            job
        });
    } catch (error) {
        console.error('Get job error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching job'
        });
    }
});

// @route   POST /api/jobs/:id/apply
// @desc    Submit a proposal
// @access  Private
router.post('/:id/apply', protect, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check if user is the client
        if (job.client.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot apply to your own job'
            });
        }

        // Check if already applied
        const existingProposal = await Proposal.findOne({
            job: req.params.id,
            freelancer: req.user._id
        });

        if (existingProposal) {
            return res.status(400).json({
                success: false,
                message: 'You have already submitted a proposal for this job'
            });
        }

        const { coverLetter, bidAmount, estimatedDays } = req.body;

        const proposal = await Proposal.create({
            job: req.params.id,
            freelancer: req.user._id,
            coverLetter,
            bidAmount,
            estimatedDays
        });

        // Add proposal to job
        job.proposals.push(proposal._id);
        await job.save();

        res.status(201).json({
            success: true,
            message: 'Proposal submitted successfully',
            proposal
        });
    } catch (error) {
        console.error('Submit proposal error:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting proposal'
        });
    }
});

// @route   GET /api/jobs/:id/proposals
// @desc    Get all proposals for a job
// @access  Private (Job owner only)
router.get('/:id/proposals', protect, async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job not found'
            });
        }

        // Check ownership
        if (job.client.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view proposals for this job'
            });
        }

        const proposals = await Proposal.find({ job: req.params.id })
            .populate('freelancer', 'name profilePhoto university major rating totalReviews')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: proposals.length,
            proposals
        });
    } catch (error) {
        console.error('Get proposals error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching proposals'
        });
    }
});

module.exports = router;
