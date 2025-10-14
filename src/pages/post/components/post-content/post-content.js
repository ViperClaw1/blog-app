import styled from 'styled-components';
import { H2, Icon } from '../../../../components';

const PostContentContainer = ({
	className,
	post: { id, title, imageUrl, content, publishedAt, comments },
}) => {
	return (
		<div className={className}>
			<img src={imageUrl} alt={title} />
			<H2>{title}</H2>
			<div className="special-panel">
				<div className="published-at">
					<Icon
						iconCode="fa-calendar-o"
						margin="0 10px 0 0"
						size="18px"
						onClick={() => {}}
					></Icon>
					{publishedAt}
				</div>
				<div className="buttons">
					<Icon
						iconCode="fa-pencil-square-o"
						size="21px"
						onClick={() => {}}
					></Icon>
					<Icon
						iconCode="fa-trash-o"
						margin="0 0 0 12px"
						size="21px"
						onClick={() => {}}
					></Icon>
				</div>
			</div>
			<div className="post-text">{content}</div>
		</div>
	);
};

export const PostContent = styled(PostContentContainer)`
	img {
		float: left;
		margin: 0 20px 10px 0;
	}

	div,
	h2 {
		text-align: left;
	}

	& .special-panel {
		margin: -20px 0 20px;
		font-size: 18px;
		line-height: 0;
		display: flex;
		justify-content: space-between;
	}

	& .published-at {
		display: flex;
		align-items: center;
		font-size: 18px;
	}

	& .buttons {
		display: flex;
	}

	& .post-text {
		font-size: 18px;
	}
`;
