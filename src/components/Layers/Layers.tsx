import React from 'react';

interface LayerProps {
  children: React.ReactFragment;
}

const Layers: React.FC<LayerProps> = ({ children }) => {
  return <div>{children}</div>;
};

export default Layers;
