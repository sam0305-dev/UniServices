const mongoose = require('mongoose');

const ProposalSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job',
        required: true
    },
    freelancer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    coverLetter: {
        type: String,
        required: [true, 'Please add a cover letter'],
        maxlength: [1000, 'Cover letter cannot be more than 1000 characters']
    },
    bidAmount: {
        type: Number,
        required: [true, 'Please add your bid amount']
    },
    estimatedDays: {
        type: Number,
        required: [true, 'Please add estimated days for completion']
    },
    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Prevent multiple proposals from same freelancer on same job
ProposalSchema.index({ job: 1, freelancer: 1 }, { unique: true });

module.exports = mongoose.model('Proposal', ProposalSchema);
