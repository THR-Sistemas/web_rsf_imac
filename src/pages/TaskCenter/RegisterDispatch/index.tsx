import React from 'react';

import { DispatchForm } from 'components/DispatchForm';

const RegisterDispatch = () => {
  return (
    <DispatchForm
      isDisabled={false}
      processReturn={false}
      pageTitle="Despacho"
      buttonTitle="GERAR DESPACHO"
    />
  );
};

export default RegisterDispatch;
