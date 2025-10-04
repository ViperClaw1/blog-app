import { Link, useNavigate } from 'react-router-dom';
import { Button, Icon } from '../../../../components';
import styled from 'styled-components';
import { ROLE } from '../../../../constants/role';
import {
	selectUserRole,
	selectUserLogin,
	selectUserSession,
} from '../../../../selectors';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../../../actions/logout';

const RightAligned = styled.div`
	display: flex;
	justify-content: flex-end;
	align-items: centered;
`;

const StyledBackIcon = styled.div`
	&:hover {
		cursor: pointer;
	}
`;

const StyledLogoutIcon = styled.div`
	margin: 0 0 0 0;
	&:hover {
		cursor: pointer;
	}
`;

const UserName = styled.div`
	font-size: 18px;
	font-weight: bold;
`;

const ControlPanelContainer = ({ className }) => {
	const navigate = useNavigate();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const dispatch = useDispatch();
	const session = useSelector(selectUserSession);

	return (
		<div className={className}>
			<RightAligned>
				{roleId === ROLE.GUEST ? (
					<Button>
						<Link to="/login">Войти</Link>
					</Button>
				) : (
					<>
						<UserName>{login}</UserName>
						<StyledLogoutIcon onClick={() => dispatch(logout(session))}>
							<Icon iconCode="fa-sign-out" margin="0 0 0 10px" />
						</StyledLogoutIcon>
					</>
				)}
			</RightAligned>
			<RightAligned>
				<StyledBackIcon onClick={() => navigate(-1)}>
					<Icon iconCode="fa-backward" margin="10px 20px 0 0" />
				</StyledBackIcon>
				<Link to="/post">
					<Icon iconCode="fa-file-text-o" margin="10px 20px 0 0" />
				</Link>
				<Link to="/users">
					<Icon iconCode="fa-users" margin="10px 0 0 0" />
				</Link>
			</RightAligned>
		</div>
	);
};

export const ControlPanel = styled(ControlPanelContainer)``;
