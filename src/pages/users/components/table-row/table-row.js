import PropTypes from 'prop-types';
import styled from 'styled-components';

const TableRowContainer = ({ className, children }) => (
	<div className={className}>{children}</div>
);

export const TableRow = styled(TableRowContainer)`
	display: flex;
	margin-right: 10px;
	${({ border }) => (border ? 'border: 1px solid #ccc;' : '')};

	& div {
		display: flex;
		padding: 2px 10px;
		align-items: center;
		text-align: left;
		line-height: 2;
	}

	& .login-column {
		width: 172px;
	}
	& .registered-at-column {
		width: 213px;
	}
	& .role-column {
		width: auto;
	}
`;

TableRow.propTypes = {
	children: PropTypes.node.isRequired,
};
