import React, { useEffect } from 'react';
import Div from '../styled/Containers/Div';

interface Props {
  show: boolean;
  width?: string;
  height?: string;
  styleBody?: any;
  zIndex?: string;
  children: React.ReactNode;
}

const Modal = ({ show, children, width, height, zIndex, styleBody }: Props) => {
  useEffect(() => {
    const body = document.querySelector('body');
    body!.style.overflowY = show ? 'hidden' : 'auto';

    return () => {
      body!.style.overflowY = 'auto';
    };
  }, [show]);

  return (
    <Div
      id="modal"
      style={{
        display: `${show ? 'flex' : 'none'}`,
        justifyContent: `${show ? 'center' : ''}`,
        alignItems: `${show ? 'center' : ''}`,
      }}
      width="100%"
      height="100%"
      p="1rem"
      tabIndex={-1}
      aria-hidden="true"
      position="fixed"
      top="0px"
      left="0px"
      right="0px"
      bottom="0px"
      zIndex={zIndex || '1000'}
      overflow="auto"
      bg="rgba(0,0,0,0.5)"
    >
      <Div
        position="absolute"
        top="50%"
        transform="translateY(-50%)"
        width={`${width ?? '33%'}`}
        height={`${height ?? 'auto'}`}
        maxHeight="90%"
        maxWidth="90vw"
      >
        <Div
          bg="white"
          borderRadius="0.5rem"
          className="shadow_md"
          {...styleBody}
        >
          {children}
        </Div>
      </Div>
    </Div>
  );
};

export default Modal;
