import styled from 'styled-components';
import { Icon } from '../../../../../../components';

const CommentContainer = ({ className, id, author, content, publishedAt }) => {
	return (
		<div className={className}>
			<div className="comment-wrap">
				<div className="info-panel">
					<div className="author">
						<Icon
							iconCode="fa-user-circle-o"
							size="18px"
							onClick={() => {}}
						></Icon>
						{author}
					</div>
					<div className="published-at">
						<Icon
							iconCode="fa-calendar-o"
							size="18px"
							margin="0 10px 5px 0"
							onClick={() => {}}
						></Icon>
						{publishedAt}
					</div>
				</div>
				<div className="comment-text">{content}</div>
			</div>
			<Icon
				iconCode="fa-trash-o"
				size="21px"
				margin="auto 0"
				onClick={() => {}}
			></Icon>
		</div>
	);
};

export const Comment = styled(CommentContainer)`
	display: flex;
	width: 100%;
	margin-top: 10px;

	& .comment-wrap {
		border: 1px solid #ccc;
		width: 550px;
		padding: 5px 10px;
		margin: 0 10px 0 0;
	}

	& .info-panel {
		display: flex;
		justify-content: space-between;
	}

	& .author {
		display: flex;
		gap: 10px;
	}

	& .published-at {
		display: flex;
	}

	& .comment-text {
		text-align: left;
	}
`;
