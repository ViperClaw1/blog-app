import PropTypes from 'prop-types';
import { Icon, Input } from '../../../../components';
import styled from 'styled-components';

const SearchContainer = ({ className, searchTerm, onChange }) => {
	return (
		<div className={className}>
			<Input
				value={searchTerm}
				placeholder="Поиск по заголовкам..."
				onChange={onChange}
			/>
			<Icon iconCode="fa-search" size="18px" inactive={true}></Icon>
		</div>
	);
};

export const Search = styled(SearchContainer)`
	display: flex;
	position: relative;
	margin: 40px auto 0;
	width: 340px;
	height: 40px;
	border: 1px solid #ccc;
	outline: none;

	& > input {
		outline: none;
		padding: 10px 40px 10px 10px;
	}

	& > div {
		position: absolute;
		right: 10px;
		top: 5px;
	}
`;

Search.propTypes = {
	searchTerm: PropTypes.string.isRequired,
	onChange: PropTypes.func.isRequired,
};
