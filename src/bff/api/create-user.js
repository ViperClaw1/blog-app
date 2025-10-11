import { generateDate } from '../utils/generate-date';

export const createUser = async (login, password) => {
	return fetch('http://localhost:3005/users', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf8',
		},
		body: JSON.stringify({
			login,
			password,
			registered_at: generateDate(),
			role_id: 2,
		}),
	}).then((newUser) => newUser.json());
};
