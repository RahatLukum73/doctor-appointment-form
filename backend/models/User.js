const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: [true, 'Email обязателен для заполнения'],
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: {
			type: String,
			required: [true, 'Пароль обязателен для заполнения'],
			minlength: 6,
		},
		role: {
			type: String,
			enum: ['operator', 'admin'],
			default: 'operator',
		},
	},
	{
		timestamps: true,
	},
);

// Хеширование пароля перед сохранением
userSchema.pre('save', async function (next) {
	if (!this.isModified('password')) return next();
	this.password = await bcrypt.hash(this.password, 12);
	next();
});

// Метод для проверки пароля
userSchema.methods.correctPassword = async function (candidatePassword, userPassword) {
	return await bcrypt.compare(candidatePassword, userPassword);
};

module.exports = mongoose.model('User', userSchema);
