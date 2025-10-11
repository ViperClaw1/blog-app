import { createUser, getUser } from '../api';
import { sessions } from '../sessions';

export const register = async (regLogin, regPassword) => {
	const user = await getUser(regLogin);

	if (user) {
		return {
			error: 'Данный пользователь уже существует',
			response: null,
		};
	}

	const newUser = await createUser(regLogin, regPassword);

	return {
		error: null,
		response: {
			id: newUser.id,
			login: newUser.login,
			roleId: newUser.role_id,
			session: sessions.create(newUser),
		},
	};
};
