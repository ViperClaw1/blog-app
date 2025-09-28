import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../../../icon/icon';
import styled from 'styled-components';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
`;

const StyledLink = styled(Link)`
	display: flex;
	justify-content: center;
	align-items: center;
	font-size: 18px;
	width: 100px;
	height: 32px;
	border: 1px solid #ccc;
	background-color: #eee;
`;

const StyledButton = styled.div`
	&:hover {
		cursor: pointer;
	}
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();
	return (
		<div className={className}>
			<RightAligned>
				<StyledLink to="/login">Войти</StyledLink>
			</RightAligned>
			<RightAligned>
				<StyledButton onClick={() => navigate(-1)}>
					<Icon iconCode="fa-backward" margin="5px 20px 0 0" />
				</StyledButton>
				<Link to="/post">
					<Icon iconCode="fa-file-text-o" margin="5px 20px 0 0" />
				</Link>
				<Link to="/users">
					<Icon iconCode="fa-users" margin="5px 0 0 0" />
				</Link>
			</RightAligned>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)``;
