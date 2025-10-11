import { ROLE } from '../../constants';
import { deleteUser } from '../api';
import { sessions } from '../sessions';

export const removeUser = async (userSession, userId) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'Доступ запрещен',
			response: null,
		};
	}

	deleteUser(userId);

	return {
		error: null,
		response: true,
	};
};
