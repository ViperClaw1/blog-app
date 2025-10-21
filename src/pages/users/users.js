import { H2, Content } from '../../components';
import { UserRow } from './components/user-row/user-row';
import { TableRow } from './components/table-row/table-row';
import { useServerRequest } from '../../hooks/use-server-request';
import { useEffect, useState } from 'react';
import { checkAccess } from '../../utils';
import { ROLE } from '../../constants';
import { useSelector } from 'react-redux';
import { selectUserRole } from '../../selectors';
import styled from 'styled-components';

const UserContainer = ({ className }) => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [errorMessage, setErrorMessage] = useState(null);
	const [shouldUpdateUsersList, setShouldUpdateUsersList] = useState(false);
	const userRole = useSelector(selectUserRole);

	const requestServer = useServerRequest();

	useEffect(() => {
		if ((!checkAccess([ROLE.ADMIN]), userRole)) {
			return;
		}

		Promise.all([requestServer('fetchUsers'), requestServer('fetchRoles')]).then(
			([usersResponse, rolesResponse]) => {
				if (usersResponse.error || rolesResponse.error) {
					setErrorMessage(usersResponse.error || rolesResponse.error);
					return;
				}

				setUsers(usersResponse.response);
				setRoles(rolesResponse.response);
			},
		);
	}, [requestServer, shouldUpdateUsersList, userRole]);

	const onUserRemove = (userId) => {
		if ((!checkAccess([ROLE.ADMIN]), userRole)) {
			return;
		}

		requestServer('removeUser', userId).then(() => {
			setShouldUpdateUsersList(!shouldUpdateUsersList);
		});
	};

	return (
		<Content access={[ROLE.ADMIN]} serverError={errorMessage}>
			<div className={className}>
				<>
					<H2>Пользователи</H2>
					<div>
						<TableRow>
							<div className="login-column">Логин</div>
							<div className="registered-at-column">Дата регистрации</div>
							<div className="role-column">Роль</div>
						</TableRow>
						{users.map(({ id, login, registeredAt, roleId }) => (
							<UserRow
								key={id}
								id={id}
								login={login}
								registeredAt={registeredAt}
								roleId={roleId}
								roles={roles.filter(
									({ id: roleId }) => roleId !== ROLE.GUEST,
								)}
								onUserRemove={() => onUserRemove(id)}
							/>
						))}
					</div>
				</>
			</div>
		</Content>
	);
};

export const Users = styled(UserContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;
	width: 570px;
	margin: 0 auto;
	font-size: 18px;
`;
