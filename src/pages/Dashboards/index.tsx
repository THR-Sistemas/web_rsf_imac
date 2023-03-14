import { AuthContext } from 'contexts/Auth/AuthContext';
import React, { useContext } from 'react';
import Div from 'components/styled/Containers/Div';
import { IGradientCardData } from 'components/GradientCard';
import { IProgressCardData } from 'components/ProgressBarCard';
import { DashboardMenu } from 'components/DashboardMenu';
import { DashboardDefault } from 'components/Dashboards/DashboardDefault';

const Dashboard = () => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { getUser } = useContext(AuthContext);

  const gradientCardContent: IGradientCardData[] = [
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
    { startContent: 'Teste', endContent: '1000' },
  ];

  const progressCardContent: IProgressCardData[] = [
    { label: 'Teste', quantity: 1000, max: 5000 },
    { label: 'Teste', quantity: 1000, max: 5000 },
  ];

  return (
    <Div px="1rem">
      <Div
        mt={{
          xxsm: '1rem',
          xsm: '1rem',
          sm: '2rem',
          md: '3rem',
          lg: '3rem',
          xl: '3rem',
          '2xl': '3rem',
        }}
        maxWidth="1210px"
        margin="auto"
      >
        <DashboardMenu></DashboardMenu>
      </Div>

      <DashboardDefault
        gradientCardContent={gradientCardContent}
        progressCardContent={progressCardContent}
      />
    </Div>
  );
};

export { Dashboard };
