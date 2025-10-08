require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const seedUsers = [
	{
		email: 'qwe@qwe.com',
		password: 'qwe123',
		role: 'operator',
	},
	{
		email: 'qwe2@qwe.com',
		password: 'qwe123',
		role: 'admin',
	},
	{
		email: 'qwe3@qwe.com',
		password: 'qwe123',
		role: 'operator',
	},
];

const seedDatabase = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log('Connected to MongoDB');

		// Очистка существующих пользователей
		await User.deleteMany({});
		console.log('Cleared existing users');

		// Создание новых пользователей
		await User.create(seedUsers);
		console.log('Seed users created successfully');

		// Вывод созданных пользователей
		const users = await User.find({});
		console.log('\nCreated users:');
		users.forEach(user => {
			console.log(`- ${user.email} (${user.role})`);
		});

		console.log('\nSeed completed!');
		process.exit(0);
	} catch (error) {
		console.error('Seed error:', error);
		process.exit(1);
	}
};

seedDatabase();
