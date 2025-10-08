const express = require('express');
const Application = require('../models/Application');
const auth = require('../middleware/auth');
const router = express.Router();

// Создание новой заявки (публичный доступ)
router.post('/', async (req, res) => {
	try {
		const { fullName, phone, problem } = req.body;

		// Базовая валидация
		if (!fullName || !phone) {
			return res.status(400).json({
				success: false,
				message: 'ФИО и номер телефона обязательны для заполнения',
			});
		}

		const application = await Application.create({
			fullName,
			phone,
			problem: problem || '',
		});

		res.status(201).json({
			success: true,
			message: 'Заявка успешно отправлена',
			data: application,
		});
	} catch (error) {
		console.error('Create application error:', error);
		res.status(500).json({
			success: false,
			message: 'Ошибка при создании заявки',
		});
	}
});

// Получение всех заявок (только для авторизованных)
router.get('/', auth, async (req, res) => {
	try {
		const { page = 1, limit = 10, search = '', sort = '-createdAt' } = req.query;

		// Построение запроса для поиска
		let query = {};
		if (search) {
			query = {
				$or: [
					{ fullName: { $regex: search, $options: 'i' } },
					{ phone: { $regex: search, $options: 'i' } },
					{ problem: { $regex: search, $options: 'i' } },
				],
			};
		}

		const applications = await Application.find(query)
			.sort(sort)
			.limit(limit * 1)
			.skip((page - 1) * limit);

		const total = await Application.countDocuments(query);

		res.json({
			success: true,
			data: applications,
			pagination: {
				current: parseInt(page),
				pages: Math.ceil(total / limit),
				total,
			},
		});
	} catch (error) {
		console.error('Get applications error:', error);
		res.status(500).json({
			success: false,
			message: 'Ошибка при получении заявок',
		});
	}
});

// Обновление статуса заявки
router.patch('/:id', auth, async (req, res) => {
	try {
		const { status } = req.body;

		const application = await Application.findByIdAndUpdate(
			req.params.id,
			{ status },
			{ new: true, runValidators: true },
		);

		if (!application) {
			return res.status(404).json({
				success: false,
				message: 'Заявка не найдена',
			});
		}

		res.json({
			success: true,
			data: application,
		});
	} catch (error) {
		console.error('Update application error:', error);
		res.status(500).json({
			success: false,
			message: 'Ошибка при обновлении заявки',
		});
	}
});

module.exports = router;
