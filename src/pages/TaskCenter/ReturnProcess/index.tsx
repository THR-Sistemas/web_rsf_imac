import React from 'react';
import { DispatchForm } from 'components/DispatchForm';

const ReturnProcess = () => {
  return (
    <DispatchForm
      isDisabled={true}
      processReturn={true}
      pageTitle="Devolução"
      buttonTitle="GERAR DEVOLUÇÃO"
    />
  );
};

export default ReturnProcess;
