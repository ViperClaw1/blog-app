import { getPost } from '../api';
import { bindCommentToAuthor } from '../utils';

export const fetchPost = async (postId) => {
	let post;
	let error;

	try {
		post = await getPost(postId);
	} catch (postError) {
		error = postError;
	}

	if (error) {
		return {
			error,
			response: null,
		};
	}

	const commentWithAuthor = await bindCommentToAuthor(postId);

	return {
		error: null,
		response: {
			...post,
			comments: commentWithAuthor,
		},
	};
};
