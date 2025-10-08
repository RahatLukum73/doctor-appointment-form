import styled from 'styled-components';

const InputContainer = ({ className, error, ...props }) => {
	return (
		<div>
			<input className={`${className} ${error ? 'error' : ''}`} {...props} />
			{error && <span className='error-message'>{error}</span>}
		</div>
	);
};

export const Input = styled(InputContainer)`
	width: ${({ $width = '100%' }) => $width};
	border: 1px solid ${({ error }) => (error ? '#ff4444' : '#ddd')};
	font-size: 16px;
	padding: 12px;
	margin: 0 0 5px 0;
	border-radius: 8px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	box-sizing: border-box;
	transition: border-color 0.2s ease;

	&:focus {
		outline: none;
		border-color: ${({ error }) => (error ? '#ff4444' : '#1E90FF')};
		box-shadow: 0 0 0 3px
			${({ error }) =>
				error ? 'rgba(255, 68, 68, 0.1)' : 'rgba(30, 144, 255, 0.1)'};
	}

	&.error {
		border-color: #ff4444;
	}

	.error-message {
		color: #ff4444;
		font-size: 14px;
		display: block;
		margin-top: 4px;
	}
`;
