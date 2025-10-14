import styled from 'styled-components';
import { H2, Content } from '../../components';
import { UserRow } from './components/user-row/user-row';
import { TableRow } from './components/table-row/table-row';
import { useServerRequest } from '../../hooks/use-server-request';
import { useEffect, useState } from 'react';
import { ROLE } from '../../constants';

const UserContainer = ({ className }) => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [errorMessage, setErrorMessage] = useState(null);
	const [shouldUpdateUsersList, setShouldUpdateUsersList] = useState(false);

	const requestServer = useServerRequest();

	useEffect(() => {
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
	}, [requestServer, shouldUpdateUsersList]);

	const onUserRemove = (userId) => {
		requestServer('removeUser', userId).then(() => {
			setShouldUpdateUsersList(!shouldUpdateUsersList);
		});
	};

	return (
		<div className={className}>
			<Content error={errorMessage}>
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
			</Content>
		</div>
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
