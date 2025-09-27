import { generateDate } from './generate-date';

export const createUser = (login, password) => {
	fetch('http://lcoalhost:3005/users', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf8',
		},
		body: JSON.stringify({
			login,
			password,
			registered_id: generateDate(),
			role_id: 2,
		}),
	});
};
