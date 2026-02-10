const express = require('express');
const router = express.Router();
const Service = require('../models/Service');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/services
// @desc    Get all services with filters
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { category, search, minPrice, maxPrice, sort, featured } = req.query;

        let query = { isActive: true };

        // Category filter
        if (category && category !== 'all') {
            query.category = category;
        }

        // Search filter
        if (search) {
            query.$text = { $search: search };
        }

        // Price filter
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = Number(minPrice);
            if (maxPrice) query.price.$lte = Number(maxPrice);
        }

        // Featured filter
        if (featured === 'true') {
            query.isFeatured = true;
        }

        // Build sort object
        let sortObj = {};
        switch (sort) {
            case 'price-low':
                sortObj.price = 1;
                break;
            case 'price-high':
                sortObj.price = -1;
                break;
            case 'rating':
                sortObj.rating = -1;
                break;
            case 'popular':
                sortObj.totalOrders = -1;
                break;
            default:
                sortObj.createdAt = -1;
        }

        const services = await Service.find(query)
            .populate('provider', 'name profilePhoto rating totalReviews')
            .sort(sortObj)
            .limit(100);

        res.status(200).json({
            success: true,
            count: services.length,
            services
        });
    } catch (error) {
        console.error('Get services error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching services'
        });
    }
});

// @route   GET /api/services/:id
// @desc    Get single service by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const service = await Service.findById(req.params.id)
            .populate('provider', 'name profilePhoto rating totalReviews bio skills university major');

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        res.status(200).json({
            success: true,
            service
        });
    } catch (error) {
        console.error('Get service error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching service'
        });
    }
});

// @route   POST /api/services
// @desc    Create a new service
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { title, description, category, price, deliveryTime, tags } = req.body;

        // Validation
        if (!title || !description || !category || !price || !deliveryTime) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const service = await Service.create({
            title,
            description,
            category,
            price,
            deliveryTime,
            tags: tags || [],
            provider: req.user._id
        });

        // Add service to user's servicesOffered
        await User.findByIdAndUpdate(req.user._id, {
            $push: { servicesOffered: service._id }
        });

        const populatedService = await Service.findById(service._id)
            .populate('provider', 'name profilePhoto rating totalReviews');

        res.status(201).json({
            success: true,
            message: 'Service created successfully',
            service: populatedService
        });
    } catch (error) {
        console.error('Create service error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error creating service'
        });
    }
});

// @route   PUT /api/services/:id
// @desc    Update a service
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        let service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        // Check ownership
        if (service.provider.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this service'
            });
        }

        const { title, description, category, price, deliveryTime, tags, isActive } = req.body;

        service = await Service.findByIdAndUpdate(
            req.params.id,
            { title, description, category, price, deliveryTime, tags, isActive },
            { new: true, runValidators: true }
        ).populate('provider', 'name profilePhoto rating totalReviews');

        res.status(200).json({
            success: true,
            message: 'Service updated successfully',
            service
        });
    } catch (error) {
        console.error('Update service error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error updating service'
        });
    }
});

// @route   DELETE /api/services/:id
// @desc    Delete a service
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        // Check ownership
        if (service.provider.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to delete this service'
            });
        }

        await Service.findByIdAndDelete(req.params.id);

        // Remove service from user's servicesOffered
        await User.findByIdAndUpdate(req.user._id, {
            $pull: { servicesOffered: req.params.id }
        });

        res.status(200).json({
            success: true,
            message: 'Service deleted successfully'
        });
    } catch (error) {
        console.error('Delete service error:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting service'
        });
    }
});

module.exports = router;
