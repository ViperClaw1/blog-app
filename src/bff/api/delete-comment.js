export const deleteComment = async (id) => {
	return fetch(`http://localhost:3005/comments/${id}`, {
		method: 'DELETE',
	});
};
