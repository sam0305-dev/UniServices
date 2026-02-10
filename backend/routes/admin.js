const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Service = require('../models/Service');
const Booking = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes require authentication and admin role
router.use(protect);
router.use(adminOnly);

// @route   GET /api/admin/stats
// @desc    Get platform statistics
// @access  Admin
router.get('/stats', async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalServices = await Service.countDocuments();
        const totalBookings = await Booking.countDocuments();
        const activeServices = await Service.countDocuments({ isActive: true });
        const completedBookings = await Booking.countDocuments({ status: 'completed' });

        // Calculate total revenue (sum of completed bookings)
        const revenueData = await Booking.aggregate([
            { $match: { status: 'completed' } },
            { $group: { _id: null, total: { $sum: '$price' } } }
        ]);
        const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalServices,
                totalBookings,
                activeServices,
                completedBookings,
                totalRevenue
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching statistics'
        });
    }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Admin
router.get('/users', async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users
        });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching users'
        });
    }
});

// @route   PUT /api/admin/users/:id/toggle-active
// @desc    Toggle user active status
// @access  Admin
router.put('/users/:id/toggle-active', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        user.isActive = !user.isActive;
        await user.save();

        res.status(200).json({
            success: true,
            message: `User ${user.isActive ? 'activated' : 'deactivated'} successfully`,
            user: user.getPublicProfile()
        });
    } catch (error) {
        console.error('Toggle user active error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating user status'
        });
    }
});

// @route   GET /api/admin/services
// @desc    Get all services
// @access  Admin
router.get('/services', async (req, res) => {
    try {
        const services = await Service.find()
            .populate('provider', 'name email profilePhoto')
            .sort({ createdAt: -1 });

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

// @route   DELETE /api/admin/services/:id
// @desc    Delete a service (for inappropriate content)
// @access  Admin
router.delete('/services/:id', async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        await Service.findByIdAndDelete(req.params.id);

        // Remove from provider's servicesOffered
        await User.findByIdAndUpdate(service.provider, {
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

// @route   PUT /api/admin/services/:id/toggle-featured
// @desc    Toggle service featured status
// @access  Admin
router.put('/services/:id/toggle-featured', async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        service.isFeatured = !service.isFeatured;
        await service.save();

        res.status(200).json({
            success: true,
            message: `Service ${service.isFeatured ? 'featured' : 'unfeatured'} successfully`,
            service
        });
    } catch (error) {
        console.error('Toggle featured error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating service'
        });
    }
});

// @route   GET /api/admin/bookings
// @desc    Get all bookings
// @access  Admin
router.get('/bookings', async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('service')
            .populate('buyer', 'name email profilePhoto')
            .populate('seller', 'name email profilePhoto')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: bookings.length,
            bookings
        });
    } catch (error) {
        console.error('Get bookings error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching bookings'
        });
    }
});

module.exports = router;
