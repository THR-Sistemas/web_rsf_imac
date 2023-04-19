import React, { useContext, useState } from 'react';
import { AuthContext } from 'contexts/Auth/AuthContext';
import Flex from 'components/styled/Containers/Flex';
import Div from 'components/styled/Containers/Div';
import { LoadingModal } from 'components/LoadingModal';
import { IGradientCardData } from 'components/GradientCard';
import { IProgressCardData } from 'components/ProgressBarCard';
import { DashboardMenu } from 'components/DashboardMenu';
import { DashboardDefault } from 'components/Dashboards/DashboardDefault';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { getDashboardByOrganizationId, IDashboard } from 'services/http/task';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';

const Dashboard = () => {
  const { getUser } = useContext(AuthContext);

  const [organizationId, setOrganizationId] = useState<string | undefined>(
    getUser()?.user_organization_units?.[0]?.organization_unit?.id,
  );
  const [organizationName, setOrganizationName] = useState<string | undefined>(
    getUser()?.user_organization_units?.[0]?.organization_unit?.name,
  );

  const [tableBodyDaysAnalyzing, setTableBodyDaysAnalyzing] = useState<
    IGradientCardData[]
  >([]);

  const [tableBodyProcessByTechnician, setTableBodyProcessByTechnician] =
    useState<IGradientCardData[]>([]);

  const onPreviousPage = (index: number) => {
    setOrganizationId(
      getUser()?.user_organization_units?.[index]?.organization_unit?.id,
    );
    setOrganizationName(
      getUser()?.user_organization_units?.[index]?.organization_unit?.name,
    );
  };

  const onNextPage = (index: number) => {
    setOrganizationId(
      getUser()?.user_organization_units?.[index]?.organization_unit?.id,
    );
    setOrganizationName(
      getUser()?.user_organization_units?.[index]?.organization_unit?.name,
    );
  };

  const {
    data: dashboardData,
    isLoading,
    isRefetching,
  } = useQuery<IDashboard, AxiosError<ResponseErrors>, IDashboard>(
    ['getDashboardByOrganizationId', organizationId],
    () => getDashboardByOrganizationId(organizationId!),
    {
      onSuccess: (res) => {
        if (!res) return;

        if (organizationName !== 'Presidência') {
          if (!res.processos_divisao || !res.processos_media) return;

          const tableDataDaysAnalyzing: IGradientCardData[] = [];
          const tableDataProcessByTechnician: IGradientCardData[] = [];

          const daysAnalyzing: IGradientCardData[] = res.processos_media.map(
            (process) => {
              const endContentFormatted =
                process.qtda > 1 || process.qtda === 0 ? ' dias' : ' dia';

              return {
                startContent: process.divisao,
                endContent: process.qtda.toFixed(0) + endContentFormatted,
              };
            },
          );

          const processByTechnician: IGradientCardData[] =
            res.processos_divisao.map((process) => {
              return {
                startContent: process.divisao,
                endContent: String(process.qtda),
              };
            });

          tableDataDaysAnalyzing.push(...daysAnalyzing);
          tableDataProcessByTechnician.push(...processByTechnician);

          setTableBodyDaysAnalyzing(tableDataDaysAnalyzing!);
          setTableBodyProcessByTechnician(tableDataProcessByTechnician!);
        } else {
          if (!res.processos_divisao_qtda || !res.processos_emitidos) return;

          const tableDataProcessByDivision: IGradientCardData[] = [];
          const tableDataIssuedProcess: IGradientCardData[] = [];

          const processByDivision: IGradientCardData[] =
            res.processos_divisao_qtda.map((process) => {
              const endContentFormatted =
                process.qtda > 1 || process.qtda === 0 ? ' dias' : ' dia';

              return {
                startContent: process.divisao,
                endContent: process.qtda.toFixed(0) + endContentFormatted,
              };
            });

          const issuedProcess: IGradientCardData[] = res.processos_emitidos.map(
            (process) => {
              return {
                startContent: process.divisao,
                endContent: String(process.qtda),
              };
            },
          );

          tableDataProcessByDivision.push(...processByDivision);
          tableDataIssuedProcess.push(...issuedProcess);

          setTableBodyDaysAnalyzing(tableDataProcessByDivision!);
          setTableBodyProcessByTechnician(tableDataIssuedProcess!);
        }
      },
      onError: (error) => parseErrors(error),
      refetchOnMount: 'always',
      enabled: !!organizationId,
    },
  );

  const quantityProgressFormatted: number =
    (dashboardData?.processos_abertos! * dashboardData?.processos_andamento!) /
    100;

  const progressCardContent: IProgressCardData[] = [
    {
      label: 'Processos Abertos',
      quantity: dashboardData?.processos_abertos,
      max: dashboardData?.processos_abertos,
    },
    {
      label: 'Processos em Análise',
      quantity: !quantityProgressFormatted ? 0 : quantityProgressFormatted,
      max: dashboardData?.processos_andamento,
    },
  ];

  return (
    <>
      {!!organizationId && (isLoading || isRefetching) && <LoadingModal />}
      <Div px="1rem">
        <Flex
          width="100%"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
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
        </Flex>
        {!!organizationId ? (
          <DashboardDefault
            gradientGreenCardContent={tableBodyDaysAnalyzing}
            gradientBlueCardContent={tableBodyProcessByTechnician}
            progressCardContent={progressCardContent}
            onNextPage={onNextPage}
            onPreviousPage={onPreviousPage}
            userOrganizationUnits={getUser()?.user_organization_units}
            isLoading={isLoading}
            isRefetching={isRefetching}
          />
        ) : (
          <>
            <Flex mt="4rem" alignItems="center" justifyContent="center">
              Nenhuma unidade organizacional registrada para o seu usuário...
            </Flex>
          </>
        )}
      </Div>
    </>
  );
};

export { Dashboard };
