import { ROLE } from '../../constants';
import { createPost, updatePost } from '../api';
import { sessions } from '../sessions';

export const savePost = async (hash, newPostData) => {
	const accessRoles = [ROLE.ADMIN];

	const access = await sessions.access(hash, accessRoles);
	if (!access) {
		return {
			error: 'Доступ запрещен',
			response: null,
		};
	}

	const savedPost =
		newPostData.id !== '' ? await updatePost(newPostData) : createPost(newPostData);

	return {
		error: null,
		response: savedPost,
	};
};
