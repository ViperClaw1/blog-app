import { transformPost } from '../transformers';

export const getPost = async (postId) =>
	fetch(`http://localhost:3005/posts/${postId}`)
		.then((response) => {
			if (response.ok) {
				return response;
			}

			const error =
				response.status === 404
					? 'Такой пост не найден'
					: 'Что-то пошло не так. Попробуйте еще раз позднее';

			if (response.status === 404) {
				return Promise.reject('Такой пост не найден');
			}
			throw new Error(error);
		})
		.then((loadedPost) => loadedPost.json())
		.then((loadedPost) => loadedPost && transformPost(loadedPost));
