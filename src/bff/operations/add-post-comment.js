import { ROLE } from '../../constants';
import { createComment, getPost } from '../api';
import { sessions } from '../sessions';
import { bindCommentToAuthor } from '../utils';

export const addPostComment = async (hash, userId, postId, content) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR, ROLE.READER];

	const access = await sessions.access(hash, accessRoles);

	if (!access) {
		return {
			error: 'Доступ запрещен',
			response: null,
		};
	}

	await createComment(userId, postId, content);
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
