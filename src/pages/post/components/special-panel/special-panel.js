import styled from 'styled-components';
import { Icon } from '../../../../components';

const SpecialPanelContainer = ({ className, publishedAt, editButton }) => {
	return (
		<div className={className}>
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
				{editButton}
				<Icon
					iconCode="fa-trash-o"
					margin="0 0 0 12px"
					size="21px"
					onClick={() => {}}
				></Icon>
			</div>
		</div>
	);
};

export const SpecialPanel = styled(SpecialPanelContainer)`
	display: flex;
	justify-content: space-between;
	font-size: 18px;
	line-height: 0;
	margin: ${({ margin }) => margin};

	& .published-at {
		display: flex;
		align-items: center;
		font-size: 18px;
	}

	& .buttons {
		display: flex;
	}
`;
