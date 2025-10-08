const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
	{
		fullName: {
			type: String,
			required: [true, 'ФИО обязательно для заполнения'],
			trim: true,
		},
		phone: {
			type: String,
			required: [true, 'Номер телефона обязателен для заполнения'],
			trim: true,
		},
		problem: {
			type: String,
			trim: true,
			default: '',
		},
		status: {
			type: String,
			enum: ['new', 'in_progress', 'completed'],
			default: 'new',
		},
	},
	{
		timestamps: true,
	},
);

// Индекс для поиска
applicationSchema.index({ fullName: 'text', phone: 'text', problem: 'text' });

module.exports = mongoose.model('Application', applicationSchema);
