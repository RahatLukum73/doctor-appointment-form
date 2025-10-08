const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Логин оператора
router.post('/login', async (req, res) => {
	try {
		const { email, password } = req.body;

		// Проверка наличия email и пароля
		if (!email || !password) {
			return res.status(400).json({
				success: false,
				message: 'Пожалуйста, предоставьте email и пароль',
			});
		}

		// Поиск пользователя
		const user = await User.findOne({ email }).select('+password');

		if (!user || !(await user.correctPassword(password, user.password))) {
			return res.status(401).json({
				success: false,
				message: 'Неверный email или пароль',
			});
		}

		// Создание JWT токена
		const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
			expiresIn: '24h',
		});

		res.json({
			success: true,
			token,
			user: {
				id: user._id,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error) {
		console.error('Login error:', error);
		res.status(500).json({
			success: false,
			message: 'Ошибка сервера при авторизации',
		});
	}
});

module.exports = router;
