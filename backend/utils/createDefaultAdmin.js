const User = require('../models/User');

const createDefaultAdmin = async () => {
    try {
        // Check if admin already exists
        const adminExists = await User.findOne({ email: 'admin@gmail.com' });

        if (adminExists) {
            console.log('ℹ️  Default admin user already exists');
            return;
        }

        // Create default admin user
        const adminUser = await User.create({
            name: 'Admin',
            email: 'admin@gmail.com',
            password: 'admin123',
            role: 'admin',
            university: 'UniServices',
            major: 'Platform Administration',
            bio: 'Default administrator account for UniServices platform',
            isActive: true
        });

        console.log('✅ Default admin user created successfully');
        console.log('📧 Email: admin@gmail.com');
        console.log('🔑 Password: admin123');
        console.log('⚠️  Please change the password after first login!');

    } catch (error) {
        console.error('❌ Error creating default admin:', error.message);
    }
};

module.exports = createDefaultAdmin;
