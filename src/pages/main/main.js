import { useEffect, useMemo, useState } from 'react';
import { Pagination, PostCard, Search } from './components';
import { useServerRequest } from '../../hooks/use-server-request';
import { PAGINATION_LIMIT } from '../../constants';
import { debounce } from './components/utils/debounce';
import styled from 'styled-components';
import { getLastPageFromLinks } from '../post/components/post-form/utils';

const MainContainer = ({ className }) => {
	const [posts, setPosts] = useState([]);
	const [page, setPage] = useState(1);
	const [pagesCount, setPagesCount] = useState(1);
	const [shouldSearch, setShouldSearch] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const requestServer = useServerRequest();

	useEffect(() => {
		requestServer('fetchPosts', searchTerm, page, PAGINATION_LIMIT).then(
			({ response: { posts, links } }) => {
				setPosts(posts);
				setPagesCount(getLastPageFromLinks(links));
			},
		);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [requestServer, page, shouldSearch]);

	const startDelayedSearch = useMemo(() => debounce(setShouldSearch, 2000), []);

	const onSearch = ({ target }) => {
		setSearchTerm(target.value);
		startDelayedSearch(!shouldSearch);
	};

	return (
		<div className={className}>
			<div className="posts-and-search">
				<Search searchTerm={searchTerm} onChange={onSearch} />
				{posts.length > 0 ? (
					<div className="post-list">
						{posts.map(
							({ id, title, imageUrl, publishedAt, commentsCount }) => (
								<PostCard
									key={id}
									id={id}
									title={title}
									imageUrl={imageUrl}
									publishedAt={publishedAt}
									commentsCount={commentsCount}
								/>
							),
						)}
					</div>
				) : (
					<div className="no-posts-found">Статьи не найдены</div>
				)}
			</div>
			{pagesCount > 1 && (
				<Pagination page={page} lastPage={pagesCount} setPage={setPage} />
			)}
		</div>
	);
};

export const Main = styled(MainContainer)`
	display: flex;
	flex-direction: column;
	justify-content: space-between;

	& .post-list {
		display: flex;
		flex-wrap: wrap;
		padding: 20px;
		margin-bottom: 40px;
	}

	& .no-posts-found {
		text-align: center;
		font-size: 24px;
		padding: 20px;
		margin-top: 40px;
	}
`;
