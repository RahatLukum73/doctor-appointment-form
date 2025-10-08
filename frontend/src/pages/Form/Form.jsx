import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { applicationSchema } from '../../utils/validationSchemas';
import { formatPhone } from '../../utils/phoneMask';
import { createApplication } from '../../store/actions/applicationActions';

const FormContainer = ({ className }) => {
	const dispatch = useDispatch();
	const { loading, error } = useSelector(state => state.applications);
	const [submitted, setSubmitted] = useState(false);

	const {
		register,
		handleSubmit,
		setValue,
		watch,
		reset,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(applicationSchema),
		mode: 'onChange',
	});

	const phoneValue = watch('phone', '');

	const handlePhoneChange = e => {
		const formattedPhone = formatPhone(e.target.value);
		setValue('phone', formattedPhone, { shouldValidate: true });
	};

	const onSubmit = async data => {
		try {
			await dispatch(createApplication(data));
			reset();
			setSubmitted(true);
			setTimeout(() => setSubmitted(false), 3000);
		} catch (error) {
			// Ошибка обрабатывается в action
		}
	};

	return (
		<div className={className}>
			<div className='form-wrapper'>
				<h2>Запись к врачу</h2>
				<p className='subtitle'>
					Заполните форму и наш оператор свяжется с вами в ближайшее время
				</p>

				{submitted && (
					<div className='success-message'>
						✅ Заявка успешно отправлена! Мы свяжемся с вами в ближайшее
						время.
					</div>
				)}

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className='form-group'>
						<label htmlFor='fullName'>ФИО *</label>
						<Input
							id='fullName'
							type='text'
							placeholder='Введите ваше полное имя'
							error={errors.fullName?.message}
							{...register('fullName')}
						/>
					</div>

					<div className='form-group'>
						<label htmlFor='phone'>Номер телефона *</label>
						<Input
							id='phone'
							type='tel'
							placeholder='+7 (999) 999-99-99'
							value={phoneValue}
							error={errors.phone?.message}
							{...register('phone')}
							onChange={handlePhoneChange}
						/>
					</div>

					<div className='form-group'>
						<label htmlFor='problem'>Опишите вашу проблему</label>
						<textarea
							id='problem'
							placeholder='Опишите ваши симптомы или проблему (необязательно)'
							className={errors.problem ? 'error' : ''}
							{...register('problem')}
						/>
						{errors.problem && (
							<span className='error-message'>
								{errors.problem.message}
							</span>
						)}
					</div>

					<Button type='submit' disabled={loading} $background='#4CAF50'>
						{loading ? 'Отправка...' : 'Отправить заявку'}
					</Button>
				</form>
			</div>
		</div>
	);
};

export const Form = styled(FormContainer)`
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
	min-height: 100vh;
	background: #f8f9fa;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 20px;

	.form-wrapper {
		background: white;
		border-radius: 20px;
		padding: 40px;
		width: 100%;
		max-width: 500px;
		box-shadow: 0 0 40px rgba(0, 0, 0, 0.1);
	}

	h2 {
		text-align: center;
		margin: 0 0 10px 0;
		color: #333;
		font-size: 28px;
	}

	.subtitle {
		text-align: center;
		color: #666;
		margin-bottom: 30px;
		font-size: 16px;
	}

	.success-message {
		background: #d4edda;
		color: #155724;
		padding: 12px;
		border-radius: 8px;
		margin-bottom: 20px;
		text-align: center;
		border: 1px solid #c3e6cb;
	}

	.form-group {
		margin-bottom: 20px;
	}

	label {
		display: block;
		margin-bottom: 8px;
		font-weight: 500;
		color: #333;
	}

	textarea {
		width: 100%;
		border: 1px solid
			${({ errors }) => (errors?.problem ? '#ff4444' : '#ddd')};
		font-size: 16px;
		padding: 12px;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		box-sizing: border-box;
		resize: vertical;
		min-height: 100px;
		font-family: inherit;

		&:focus {
			outline: none;
			border-color: #1e90ff;
			box-shadow: 0 0 0 3px rgba(30, 144, 255, 0.1);
		}

		&.error {
			border-color: #ff4444;
		}
	}

	.error-message {
		color: #ff4444;
		font-size: 14px;
		display: block;
		margin-top: 4px;
	}

	button {
		width: 100%;
		margin-top: 10px;
	}
`;
