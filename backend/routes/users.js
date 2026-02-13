const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @route   GET /api/users/:id
// @desc    Get user profile by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')
            .populate('servicesOffered');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching user'
        });
    }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    try {
        const {
            name, bio, skills, university, major, profilePhoto, hourlyRate,
            title, portfolio, languages, education, workHistory
        } = req.body;

        const updateData = {};
        if (name) updateData.name = name;
        if (bio !== undefined) updateData.bio = bio;
        if (skills) updateData.skills = skills;
        if (university !== undefined) updateData.university = university;
        if (major !== undefined) updateData.major = major;
        if (profilePhoto) updateData.profilePhoto = profilePhoto;
        if (hourlyRate !== undefined) updateData.hourlyRate = hourlyRate;
        if (title !== undefined) updateData.title = title;
        if (portfolio) updateData.portfolio = portfolio;
        if (languages) updateData.languages = languages;
        if (education) updateData.education = education;
        if (workHistory) updateData.workHistory = workHistory;

        const user = await User.findByIdAndUpdate(
            req.user._id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            user
        });
    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Error updating profile'
        });
    }
});

module.exports = router;
