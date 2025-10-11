import { ROLE } from '../../constants';
import { setUserRole } from '../api';
import { sessions } from '../sessions';

export const updateUserRole = async (userSession, userId, newUserRoleId) => {
	const accessRoles = [ROLE.ADMIN];

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'Доступ запрещен',
			response: null,
		};
	}

	setUserRole(userId, newUserRoleId);

	return {
		error: null,
		response: true,
	};
};
