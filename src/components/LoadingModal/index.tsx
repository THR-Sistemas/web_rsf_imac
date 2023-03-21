import Modal from 'components/Modal';
import Spinner from 'components/styled/Loading/Spinner/Spinner';
import React from 'react';
import { CSSObject } from 'styled-components';

interface Props {
  width?: string;
}

const LoadingModal = ({ width }: Props) => {
  const modalBodyStyles: CSSObject = {
    bg: 'transparent',
    className: '',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <>
      <Modal show={true} styleBody={modalBodyStyles} zIndex="1001">
        <Spinner width={width} height={width} />
      </Modal>
    </>
  );
};

export { LoadingModal };
