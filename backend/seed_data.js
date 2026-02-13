const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

const users = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'student',
        primaryRole: 'seller',
        bio: 'Computer Science student with a passion for web development.',
        university: 'Tech University',
        major: 'Computer Science',
        skills: ['React', 'Node.js', 'MongoDB'],
        hourlyRate: 25,
        title: 'Full Stack Developer',
        languages: [{ language: 'English', proficiency: 'Native' }],
        workHistory: [
            {
                jobTitle: 'Frontend Intern',
                company: 'Tech Corp',
                from: new Date('2024-01-01'),
                to: new Date('2024-06-01'),
                description: 'Built responsive UIs using React.'
            }
        ]
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'student',
        primaryRole: 'buyer',
        bio: 'Business student needing help with technical projects.',
        university: 'Business College',
        major: 'Marketing',
        title: 'Marketing Specialist'
    }
];

const jobs = [
    {
        title: 'Need a React Developer for Portfolio Site',
        description: 'I need someone to help me build a personal portfolio website using React and Tailwind CSS. The design is ready.',
        category: 'Coding Help',
        budget: 200,
        budgetType: 'Fixed',
        experienceLevel: 'Intermediate',
        estimatedTime: 'Less than 1 month',
        tags: ['React', 'Tailwind CSS', 'Web Development'],
        status: 'open'
    },
    {
        title: 'Calculus Tutor Needed',
        description: 'Looking for a tutor to help me prepare for my Calculus II midterm. Focus on integration techniques.',
        category: 'Tutoring',
        budget: 30,
        budgetType: 'Hourly',
        experienceLevel: 'Expert',
        estimatedTime: 'less than 1 month', // adjusted to match enum if strict, but enum showed 'Less than 1 month'
        tags: ['Calculus', 'Math', 'Tutoring'],
        status: 'open'
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        // Clear existing data
        await User.deleteMany({});
        await Job.deleteMany({});
        console.log('Data cleared');

        // Insert Users
        const createdUsers = await User.create(users);
        console.log(`Created ${createdUsers.length} users`);

        // Assign client to jobs
        const client = createdUsers[1]._id; // Jane is the client
        const jobsWithClient = jobs.map(job => ({ ...job, client }));

        // Insert Jobs
        const createdJobs = await Job.create(jobsWithClient);
        console.log(`Created ${createdJobs.length} jobs`);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();
