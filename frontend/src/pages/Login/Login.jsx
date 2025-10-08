import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { loginSchema } from '../../utils/validationSchemas';
import { login, clearError } from '../../store/actions/authActions';

const LoginContainer = ({ className }) => {
	const dispatch = useDispatch();
	const { loading, error, isAuthenticated } = useSelector(state => state.auth);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(loginSchema),
		mode: 'onChange',
	});

	useEffect(() => {
		dispatch(clearError());
	}, [dispatch]);

	const onSubmit = async data => {
		await dispatch(login(data.email, data.password));
	};

	if (isAuthenticated) {
		return <Navigate to='/table' replace />;
	}

	return (
		<div className={className}>
			<div className='login-wrapper'>
				<h2>Вход для операторов</h2>
				<p className='subtitle'>Введите ваши учетные данные</p>

				{error && <div className='error-message'>{error}</div>}

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className='form-group'>
						<label htmlFor='email'>Электронная почта</label>
						<Input
							id='email'
							type='email'
							placeholder='operator@clinic.com'
							error={errors.email?.message}
							{...register('email')}
						/>
					</div>

					<div className='form-group'>
						<label htmlFor='password'>Пароль</label>
						<Input
							id='password'
							type='password'
							placeholder='Введите ваш пароль'
							error={errors.password?.message}
							{...register('password')}
						/>
					</div>

					<Button type='submit' disabled={loading} $background='#4CAF50'>
						{loading ? 'Вход...' : 'Войти'}
					</Button>
				</form>

				<div className='demo-accounts'>
					<h4>Тестовые аккаунты:</h4>
					<p>qwe@qwe.com / qwe123</p>
					<p>qwe2@qwe.com / qwe123</p>
					<p>qwe3@qwe.com / qwe123</p>
				</div>
			</div>
		</div>
	);
};

export const Login = styled(LoginContainer)`
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
	min-height: 100vh;
	background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 20px;

	.login-wrapper {
		background: white;
		border-radius: 20px;
		padding: 40px;
		width: 100%;
		max-width: 400px;
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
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

	.error-message {
		background: #f8d7da;
		color: #721c24;
		padding: 12px;
		border-radius: 8px;
		margin-bottom: 20px;
		text-align: center;
		border: 1px solid #f5c6cb;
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

	button {
		width: 100%;
		margin-top: 10px;
	}

	.demo-accounts {
		margin-top: 30px;
		padding: 20px;
		background: #f8f9fa;
		border-radius: 8px;
		border-left: 4px solid #1e90ff;

		h4 {
			margin: 0 0 10px 0;
			color: #333;
			font-size: 14px;
		}

		p {
			margin: 5px 0;
			font-size: 12px;
			color: #666;
			font-family: monospace;
		}
	}
`;
