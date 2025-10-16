import styled from 'styled-components';
import { Button } from '../button/button';
import { useSelector } from 'react-redux';
import {
	selectModalIsOpen,
	selectModalOnCancel,
	selectModalOnConfirm,
	selectModalTitle,
} from '../../selectors';

const ModalContainer = ({ className }) => {
	const isOpen = useSelector(selectModalIsOpen);
	const title = useSelector(selectModalTitle);
	const onConfirm = useSelector(selectModalOnConfirm);
	const onCancel = useSelector(selectModalOnCancel);

	if (!isOpen) {
		return null;
	}

	return (
		<div className={className}>
			<div className="overlay"></div>
			<div className="modal-box">
				<h3>{title}</h3>
				<div className="buttons">
					<Button width="120px" onClick={onConfirm}>
						Да
					</Button>
					<Button width="120px" onClick={onCancel}>
						Отмена
					</Button>
				</div>
			</div>
		</div>
	);
};

export const Modal = styled(ModalContainer)`
	position: fixed;
	z-index: 20;
	top: 0;
	right: 0;
	bottom: 0;
	left: 0;

	& .overlay {
		background-color: rgba(0, 0, 0, 0.7);
		width: 100%;
		height: 100%;
		position: absolute;
	}

	& .modal-box {
		position: relative;
		top: 50%;
		transform: translate(0, -50%);
		z-index: 30;
		width: 350px;
		margin: 0 auto;
		background-color: #fff;
		padding: 20px;
		border: 1px solid #aaa;
	}

	& h3 {
		margin: 0 0 20px 0;
		text-align: center;
	}

	& .buttons {
		display: flex;
		gap: 10px;
		justify-content: center;
	}
`;
