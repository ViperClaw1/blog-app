import PropTypes from 'prop-types';
import { Icon } from '../../../../components';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const PostCardContainer = ({
	className,
	id,
	title,
	imageUrl,
	publishedAt,
	commentsCount,
}) => {
	return (
		<div className={className}>
			<Link to={`/post/${id}`}>
				<img src={imageUrl} alt={title} />
				<div className="post-card-footer">
					<div className="title-wrap">
						<h4>{title}</h4>
					</div>
					<div className="post-card-info">
						<div className="published-at">
							<Icon
								iconCode="fa-calendar-o"
								margin="0 10px 0 0"
								size="18px"
								inactive={true}
							></Icon>
							{publishedAt}
						</div>
						<div className="comments-count">
							<Icon
								iconCode="fa-comment-o"
								margin="0 10px 0 0"
								size="18px"
								inactive={true}
							></Icon>
							{commentsCount}
						</div>
					</div>
				</div>
			</Link>
		</div>
	);
};

export const PostCard = styled(PostCardContainer)`
	width: 280px;
	display: flex;
	flex-direction: column;
	margin: 20px;
	border: 1px solid #ccc;

	& img {
		display: block;
	}

	& .title-wrap {
		height: 47px;
		overflow: hidden;
	}

	& h4 {
		margin: 0;
		text-overflow: ellipsis;
		text-align: left;
	}

	& .post-card-footer {
		border-top: 1px solid #ccc;
		padding: 5px 10px;
	}

	& .published-at {
		display: flex;
		align-items: center;
	}

	& .comments-count {
		display: flex;
		align-items: center;
		line-height: 0;
	}

	& .post-card-info {
		display: flex;
		justify-content: space-between;
		margin-top: 5px;
	}
`;

PostCard.propTypes = {
	id: PropTypes.string.isRequired,
	title: PropTypes.string.isRequired,
	imageUrl: PropTypes.string.isRequired,
	publishedAt: PropTypes.string.isRequired,
	commentsCount: PropTypes.number.isRequired,
};
