const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a job title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description'],
        maxlength: [2000, 'Description cannot be more than 2000 characters']
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: [
            'Resume Help',
            'Coding Help',
            'Tutoring',
            'Design',
            'Presentation',
            'Writing',
            'Other'
        ]
    },
    budget: {
        type: Number,
        required: [true, 'Please add a budget']
    },
    budgetType: {
        type: String,
        enum: ['Fixed', 'Hourly'],
        default: 'Fixed'
    },
    tags: [{
        type: String,
        trim: true
    }],
    deadline: {
        type: Date
    },
    status: {
        type: String,
        enum: ['open', 'in-progress', 'completed', 'cancelled'],
        default: 'open'
    },
    experienceLevel: {
        type: String,
        enum: ['Entry Level', 'Intermediate', 'Expert'],
        default: 'Intermediate'
    },
    estimatedTime: {
        type: String,
        default: 'Less than 1 month'
    },
    proposals: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Proposal'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for search
JobSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Job', JobSchema);
