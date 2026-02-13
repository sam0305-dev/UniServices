const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service'
    },
    service: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service'
    },
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Job'
    },
    buyer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed', 'cancelled', 'disputed'],
        default: 'pending'
    },
    price: {
        type: Number,
        required: true
    },
    deliveryTime: {
        type: Number,
        required: true
    },
    requirements: {
        type: String,
        maxlength: [1000, 'Requirements cannot exceed 1000 characters'],
        default: ''
    },
    deliveryDate: {
        type: Date
    },
    completedAt: {
        type: Date
    },
    review: {
        rating: {
            type: Number,
            min: 1,
            max: 5
        },
        comment: {
            type: String,
            maxlength: [500, 'Review comment cannot exceed 500 characters']
        },
        createdAt: {
            type: Date
        }
    },
    messages: [{
        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        message: {
            type: String,
            required: true,
            maxlength: [1000, 'Message cannot exceed 1000 characters']
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }]
}, {
    timestamps: true
});

// Calculate delivery date on creation
bookingSchema.pre('save', function (next) {
    if (this.isNew && !this.deliveryDate) {
        this.deliveryDate = new Date(Date.now() + this.deliveryTime * 24 * 60 * 60 * 1000);
    }
    next();
});

// Index for queries
bookingSchema.index({ buyer: 1, status: 1 });
bookingSchema.index({ seller: 1, status: 1 });
bookingSchema.index({ service: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
