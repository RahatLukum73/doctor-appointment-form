import styled from 'styled-components';

const ButtonContainer = ({ children, disabled, ...props }) => {
	return (
		<button disabled={disabled} {...props}>
			{children}
		</button>
	);
};

export const Button = styled(ButtonContainer)`
	padding: 12px 24px;
	border: none;
	border-radius: 8px;
	font-size: 16px;
	font-weight: 500;
	transition: all 0.2s ease;
	cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
	text-align: center;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
	background: ${({ disabled, $background = '#1E90FF' }) =>
		disabled ? '#ccc' : $background};
	color: ${({ $color = '#fff' }) => $color};
	opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

	&:hover {
		transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(-1px)')};
		box-shadow: ${({ disabled }) =>
			disabled
				? '0 2px 4px rgba(0, 0, 0, 0.1)'
				: '0 4px 8px rgba(0, 0, 0, 0.15)'};
	}

	&:active {
		transform: ${({ disabled }) => (disabled ? 'none' : 'translateY(0)')};
	}
`;
