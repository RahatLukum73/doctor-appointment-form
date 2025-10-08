import * as yup from 'yup';

export const applicationSchema = yup.object({
	fullName: yup
		.string()
		.required('ФИО обязательно для заполнения')
		.min(2, 'ФИО должно содержать минимум 2 символа')
		.max(100, 'ФИО должно содержать максимум 100 символов'),
	phone: yup
		.string()
		.required('Номер телефона обязателен для заполнения')
		.matches(
			/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/,
			'Введите корректный номер телефона'
		),
	problem: yup
		.string()
		.max(1000, 'Описание проблемы должно содержать максимум 1000 символов'),
});

export const loginSchema = yup.object({
	email: yup
		.string()
		.email('Введите корректный email')
		.required('Email обязателен для заполнения'),
	password: yup
		.string()
		.required('Пароль обязателен для заполнения')
		.min(6, 'Пароль должен содержать минимум 6 символов'),
});
