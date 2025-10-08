import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import { Button } from '../../shared/ui/Button/Button';
import { Input } from '../../shared/ui/Input/Input';
import { ProtectedRoute } from '../../components/ProtectedRoute/ProtectedRoute';
import {
	fetchApplications,
	searchApplications,
	setFilters,
} from '../../store/actions/applicationActions';
import { logout } from '../../store/actions/authActions';
import { formatDate } from '../../utils/dateFormat';

const TableContainer = ({ className }) => {
	const dispatch = useDispatch();
	const { applications, loading, pagination, filters } = useSelector(
		state => state.applications
	);
	const { user } = useSelector(state => state.auth);

	const [localSearch, setLocalSearch] = useState(filters.search);

	useEffect(() => {
		dispatch(fetchApplications({ ...filters, page: pagination.current }));
	}, [dispatch, filters.sort, pagination.current]);

	useEffect(() => {
		const timer = setTimeout(() => {
			if (localSearch !== filters.search) {
				dispatch(searchApplications(localSearch, dispatch));
			}
		}, 500);

		return () => clearTimeout(timer);
	}, [localSearch, dispatch]);

	const handleSearchChange = e => {
		setLocalSearch(e.target.value);
	};

	const handleSortChange = field => {
		const newSort = filters.sort === field ? `-${field}` : field;
		dispatch(setFilters({ sort: newSort }));
	};

	const handlePageChange = page => {
		dispatch(fetchApplications({ ...filters, page }));
	};

	const handleLogout = () => {
		dispatch(logout());
	};

	const getSortIcon = field => {
		if (filters.sort === field) return '↑';
		if (filters.sort === `-${field}`) return '↓';
		return '↕';
	};

	return (
		<ProtectedRoute>
			<div className={className}>
				<div className='header'>
					<div className='header-info'>
						<h1>Заявки пациентов</h1>
						<p>Добро пожаловать, {user?.email}</p>
					</div>
					<Button onClick={handleLogout} $background='#ff4444'>
						Выйти
					</Button>
				</div>

				<div className='controls'>
					<div className='search-box'>
						<Input
							type='text'
							placeholder='Поиск по ФИО, телефону или проблеме...'
							value={localSearch}
							onChange={handleSearchChange}
							$width='300px'
						/>
					</div>
				</div>

				<div className='table-container'>
					{loading ? (
						<div className='loading'>Загрузка...</div>
					) : (
						<>
							<table>
								<thead>
									<tr>
										<th onClick={() => handleSortChange('createdAt')}>
											Дата отправки {getSortIcon('createdAt')}
										</th>
										<th onClick={() => handleSortChange('fullName')}>
											ФИО {getSortIcon('fullName')}
										</th>
										<th onClick={() => handleSortChange('phone')}>
											Телефон {getSortIcon('phone')}
										</th>
										<th>Проблема</th>
										<th onClick={() => handleSortChange('status')}>
											Статус {getSortIcon('status')}
										</th>
									</tr>
								</thead>
								<tbody>
									{applications.map(application => (
										<tr key={application._id}>
											<td>{formatDate(application.createdAt)}</td>
											<td>{application.fullName}</td>
											<td>{application.phone}</td>
											<td>
												<div className='problem-cell'>
													{application.problem || 'Не указана'}
												</div>
											</td>
											<td>
												<span
													className={`status status-${application.status}`}
												>
													{application.status === 'new' && 'Новая'}
													{application.status === 'in_progress' &&
														'В работе'}
													{application.status === 'completed' &&
														'Завершена'}
												</span>
											</td>
										</tr>
									))}
								</tbody>
							</table>

							{applications.length === 0 && (
								<div className='no-data'>
									{filters.search
										? 'Заявки не найдены'
										: 'Заявок пока нет'}
								</div>
							)}
						</>
					)}
				</div>

				{pagination.pages > 1 && (
					<div className='pagination'>
						<Button
							disabled={pagination.current === 1}
							onClick={() => handlePageChange(pagination.current - 1)}
							$background='#6c757d'
						>
							Назад
						</Button>

						<span className='page-info'>
							Страница {pagination.current} из {pagination.pages}
						</span>

						<Button
							disabled={pagination.current === pagination.pages}
							onClick={() => handlePageChange(pagination.current + 1)}
							$background='#6c757d'
						>
							Вперед
						</Button>
					</div>
				)}

				<div className='summary'>Всего заявок: {pagination.total}</div>
			</div>
		</ProtectedRoute>
	);
};

export const Table = styled(TableContainer)`
	font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
	padding: 20px;
	max-width: 1200px;
	margin: 0 auto;
	min-height: 100vh;
	background: #f8f9fa;

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 30px;
		padding: 20px;
		background: white;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

		h1 {
			margin: 0;
			color: #333;
			font-size: 28px;
		}

		p {
			margin: 5px 0 0 0;
			color: #666;
			font-size: 14px;
		}
	}

	.controls {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20px;
		padding: 20px;
		background: white;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.search-box {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.table-container {
		background: white;
		border-radius: 12px;
		overflow: hidden;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		margin-bottom: 20px;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 14px;
	}

	thead {
		background: #f8f9fa;
		border-bottom: 2px solid #dee2e6;
	}

	th {
		padding: 16px 12px;
		text-align: left;
		font-weight: 600;
		color: #495057;
		cursor: pointer;
		user-select: none;
		transition: background-color 0.2s ease;

		&:hover {
			background: #e9ecef;
		}
	}

	td {
		padding: 16px 12px;
		border-bottom: 1px solid #dee2e6;
		color: #333;
	}

	tr {
		transition: background-color 0.2s ease;

		&:hover {
			background: #f8f9fa;
		}

		&:last-child td {
			border-bottom: none;
		}
	}

	.problem-cell {
		max-width: 300px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.status {
		padding: 6px 12px;
		border-radius: 20px;
		font-size: 12px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;

		&.status-new {
			background: #e3f2fd;
			color: #1976d2;
		}

		&.status-in_progress {
			background: #fff3e0;
			color: #f57c00;
		}

		&.status-completed {
			background: #e8f5e8;
			color: #388e3c;
		}
	}

	.loading {
		text-align: center;
		padding: 40px;
		color: #666;
		font-size: 16px;
	}

	.no-data {
		text-align: center;
		padding: 40px;
		color: #999;
		font-size: 16px;
	}

	.pagination {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 20px;
		margin-bottom: 20px;
		padding: 20px;
		background: white;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	}

	.page-info {
		color: #495057;
		font-weight: 500;
		min-width: 120px;
		text-align: center;
	}

	.summary {
		text-align: center;
		padding: 15px;
		background: white;
		border-radius: 12px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
		color: #495057;
		font-weight: 500;
	}

	@media (max-width: 768px) {
		padding: 10px;

		.header {
			flex-direction: column;
			gap: 15px;
			text-align: center;
		}

		.controls {
			flex-direction: column;
			gap: 15px;
		}

		.search-box {
			width: 100%;

			input {
				width: 100% !important;
			}
		}

		.pagination {
			flex-direction: column;
			gap: 10px;
		}

		table {
			font-size: 12px;
		}

		th,
		td {
			padding: 12px 8px;
		}

		.problem-cell {
			max-width: 150px;
		}
	}
`;
