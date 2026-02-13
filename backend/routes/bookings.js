const express = require('express');
const router = express('router');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Job = require('../models/Job');
const Proposal = require('../models/Proposal');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/bookings
// @desc    Get user's bookings (both made and received)
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const { type } = req.query; // 'made' or 'received'

        let query = {};
        if (type === 'made') {
            query.buyer = req.user._id;
        } else if (type === 'received') {
            query.seller = req.user._id;
        } else {
            query.$or = [
                { buyer: req.user._id },
                { seller: req.user._id }
            ];
        }

        const bookings = await Booking.find(query)
            .populate('service')
            .populate('buyer', 'name profilePhoto email')
            .populate('seller', 'name profilePhoto email')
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

// @route   GET /api/bookings/:id
// @desc    Get single booking by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('service')
            .populate('buyer', 'name profilePhoto email')
            .populate('seller', 'name profilePhoto email')
            .populate('messages.sender', 'name profilePhoto');

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Check authorization
        if (
            booking.buyer._id.toString() !== req.user._id.toString() &&
            booking.seller._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this booking'
            });
        }

        res.status(200).json({
            success: true,
            booking
        });
    } catch (error) {
        console.error('Get booking error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching booking'
        });
    }
});

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { serviceId, requirements } = req.body;

        if (!serviceId) {
            return res.status(400).json({
                success: false,
                message: 'Service ID is required'
            });
        }

        const service = await Service.findById(serviceId);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Service not found'
            });
        }

        if (!service.isActive) {
            return res.status(400).json({
                success: false,
                message: 'This service is not currently available'
            });
        }

        // Check if user is trying to book their own service
        if (service.provider.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot book your own service'
            });
        }

        const booking = await Booking.create({
            service: serviceId,
            buyer: req.user._id,
            seller: service.provider,
            price: service.price,
            deliveryTime: service.deliveryTime,
            requirements: requirements || ''
        });

        // Update service total orders
        await Service.findByIdAndUpdate(serviceId, {
            $inc: { totalOrders: 1 }
        });

        // Add booking to user records
        await User.findByIdAndUpdate(req.user._id, {
            $push: { bookingsMade: booking._id }
        });

        await User.findByIdAndUpdate(service.provider, {
            $push: { bookingsReceived: booking._id }
        });

        const populatedBooking = await Booking.findById(booking._id)
            .populate('service')
            .populate('buyer', 'name profilePhoto email')
            .populate('seller', 'name profilePhoto email');

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            booking: populatedBooking
        });
    } catch (error) {
        console.error('Create booking error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error creating booking'
        });
    }
});

// @route   PUT /api/bookings/:id/status
// @desc    Update booking status
// @access  Private
router.put('/:id/status', protect, async (req, res) => {
    try {
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required'
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Check authorization
        if (
            booking.buyer.toString() !== req.user._id.toString() &&
            booking.seller.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to update this booking'
            });
        }

        booking.status = status;

        if (status === 'completed') {
            booking.completedAt = new Date();
        }

        await booking.save();

        const updatedBooking = await Booking.findById(booking._id)
            .populate('service')
            .populate('buyer', 'name profilePhoto email')
            .populate('seller', 'name profilePhoto email');

        res.status(200).json({
            success: true,
            message: 'Booking status updated successfully',
            booking: updatedBooking
        });
    } catch (error) {
        console.error('Update booking status error:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating booking status'
        });
    }
});

// @route   POST /api/bookings/:id/review
// @desc    Add review to completed booking
// @access  Private
router.post('/:id/review', protect, async (req, res) => {
    try {
        const { rating, comment } = req.body;

        if (!rating) {
            return res.status(400).json({
                success: false,
                message: 'Rating is required'
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Only buyer can review
        if (booking.buyer.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Only the buyer can leave a review'
            });
        }

        if (booking.status !== 'completed') {
            return res.status(400).json({
                success: false,
                message: 'Can only review completed bookings'
            });
        }

        if (booking.review && booking.review.rating) {
            return res.status(400).json({
                success: false,
                message: 'You have already reviewed this booking'
            });
        }

        booking.review = {
            rating: Number(rating),
            comment: comment || '',
            createdAt: new Date()
        };

        await booking.save();

        // Update service rating
        const service = await Service.findById(booking.service);
        const newTotalReviews = service.totalReviews + 1;
        const newRating = ((service.rating * service.totalReviews) + Number(rating)) / newTotalReviews;

        await Service.findByIdAndUpdate(booking.service, {
            rating: newRating,
            totalReviews: newTotalReviews
        });

        // Update seller rating
        const seller = await User.findById(booking.seller);
        const newSellerTotalReviews = seller.totalReviews + 1;
        const newSellerRating = ((seller.rating * seller.totalReviews) + Number(rating)) / newSellerTotalReviews;

        await User.findByIdAndUpdate(booking.seller, {
            rating: newSellerRating,
            totalReviews: newSellerTotalReviews
        });

        res.status(200).json({
            success: true,
            message: 'Review added successfully',
            booking
        });
    } catch (error) {
        console.error('Add review error:', error);
        res.status(500).json({
            success: false,
            message: 'Error adding review'
        });
    }
});

// @route   POST /api/bookings/:id/message
// @desc    Add message to booking
// @access  Private
router.post('/:id/message', protect, async (req, res) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                message: 'Message is required'
            });
        }

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }

        // Check authorization
        if (
            booking.buyer.toString() !== req.user._id.toString() &&
            booking.seller.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to message in this booking'
            });
        }

        booking.messages.push({
            sender: req.user._id,
            message,
            timestamp: new Date()
        });

        await booking.save();

        const updatedBooking = await Booking.findById(booking._id)
            .populate('messages.sender', 'name profilePhoto');

        res.status(200).json({
            success: true,
            message: 'Message sent successfully',
            booking: updatedBooking
        });
    } catch (error) {
        console.error('Send message error:', error);
        res.status(500).json({
            success: false,
            message: 'Error sending message'
        });
    }
});

// @route   POST /api/bookings/accept-proposal
// @desc    Accept a proposal and create a booking
// @access  Private
router.post('/accept-proposal', protect, async (req, res) => {
    try {
        const { proposalId } = req.body;

        const proposal = await Proposal.findById(proposalId)
            .populate('job')
            .populate('freelancer');

        if (!proposal) {
            return res.status(404).json({
                success: false,
                message: 'Proposal not found'
            });
        }

        const job = proposal.job;

        // Check ownership
        if (job.client.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to accept this proposal'
            });
        }

        if (proposal.status === 'accepted') {
            return res.status(400).json({
                success: false,
                message: 'Proposal already accepted'
            });
        }

        // Create Booking
        // Note: Booking model expects 'service' and 'provider'. 
        // We might need to adjust Booking model or create a dummy service for the job?
        // Or simply add 'job' field to Booking model.
        // For now, let's assume we can link it.
        // Wait, the Booking model requires 'service'. 
        // I need to update Booking model to allow 'job' instead of 'service'.

        // Let's UPDATE Booking Model first.
        // But since I am in bookings.js, I will write the logic assuming Booking model is updated.

        const booking = await Booking.create({
            buyer: req.user._id,
            provider: proposal.freelancer._id,
            job: job._id, // New field
            // service: undefined, // Optional now
            status: 'pending', // or 'in-progress' if acceptance means start
            price: proposal.bidAmount
        });

        // Update Proposal status
        proposal.status = 'accepted';
        await proposal.save();

        // Update Job status
        job.status = 'in-progress'; // or keep open for multiple hires? Assume single hire for now.
        await job.save();

        res.status(201).json({
            success: true,
            message: 'Proposal accepted and booking created',
            booking
        });
    } catch (error) {
        console.error('Accept proposal error:', error);
        res.status(500).json({
            success: false,
            message: 'Error accepting proposal'
        });
    }
});

module.exports = router;
