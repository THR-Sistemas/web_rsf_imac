import React, { ReactNode } from 'react';

import './style.css';

interface Props {
  show: boolean;
  duration: string;
  children: ReactNode;
}

const Toast = ({ show, duration, children }: Props) => {
  if (!show) return null;

  return (
    <div
      className="toast"
      style={{
        animationDuration: duration,
      }}
    >
      {children}
    </div>
  );
};

export default Toast;
