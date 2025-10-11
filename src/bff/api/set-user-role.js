export const setUserRole = async (userId, roleId) => {
	return fetch(`http://localhost:3005/users/${userId}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json;charset=utf8',
		},
		body: JSON.stringify({
			role_id: roleId,
		}),
	});
};
