import { generateDate } from '../utils/generate-date';

export const createPost = async ({ title, imageUrl, content }) => {
	return fetch('http://localhost:3005/posts', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf8',
		},
		body: JSON.stringify({
			title,
			image_url: imageUrl,
			published_at: generateDate(),
			content,
		}),
	}).then((createdPost) => createdPost.json());
};
