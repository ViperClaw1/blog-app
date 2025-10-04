import { getUser } from './get-user';
import { createUser } from './create-user';
import { sessions } from './sessions';

export const server = {
	async authorize(authLogin, authPassword) {
		const user = await getUser(authLogin);

		if (!user) {
			return {
				error: 'Такой пользователь не найден',
				response: null,
			};
		}

		if (authPassword !== user.password) {
			return {
				error: 'Неверный паорль',
				response: null,
			};
		}

		return {
			error: null,
			response: {
				id: user.id,
				login: user.login,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		};
	},

	async register(regLogin, regPassword) {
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
	},
	async logout(session) {
		sessions.remove(session);
	},
};
