import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';



const NotificationContainer = ({className}) => {
	const dispatch = useDispatch();
	const notification = useSelector(state => state.ui.notification);

	useEffect(() => {
		if (notification) {
			const timer = setTimeout(() => {
				dispatch({ type: 'HIDE_NOTIFICATION' });
			}, 3000);

			return () => clearTimeout(timer);
		}
	}, [notification, dispatch]);

	if (!notification) return null;

	return (
		<div className={className} $type={notification.type} $show={true}>
			{notification.message}
		</div>
	);
};

export const Notification = styled(NotificationContainer)`
	position: fixed;
	top: 20px;
	right: 20px;
	padding: 16px 20px;
	border-radius: 8px;
	color: white;
	font-weight: 500;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	z-index: 1000;
	background: ${({ $type }) =>
		$type === 'success'
			? '#4CAF50'
			: $type === 'error'
				? '#ff4444'
				: '#2196F3'};
	transform: translateX(${({ $show }) => ($show ? '0' : '100%')});
	transition: transform 0.3s ease;
`;