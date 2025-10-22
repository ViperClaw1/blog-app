import { ROLE } from '../../constants';
import { getPost, deleteComment } from '../api';
import { sessions } from '../sessions';
import { bindCommentToAuthor } from '../utils';

export const removePostComment = async (hash, postId, id) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'Доступ запрещен',
			response: null,
		};
	}

	await deleteComment(id);
	const post = await getPost(postId);

	const commentWithAuthor = await bindCommentToAuthor(postId);

	return {
		error: null,
		response: {
			...post,
			comments: commentWithAuthor,
		},
	};
};
