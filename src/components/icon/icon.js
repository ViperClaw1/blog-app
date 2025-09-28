import styled from 'styled-components';

const IconContainer = ({ className, iconCode }) => (
	<div className={className}>
		<i className={`fa ${iconCode}`} aria-hidden="true"></i>
	</div>
);

export const Icon = styled(IconContainer)`
	font-size: ${({ size = '24px' }) => size};
	margin: ${({ margin = '0' }) => margin};
`;
