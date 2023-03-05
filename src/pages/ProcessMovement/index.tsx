/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from 'react';
import { TableProcessMovement } from 'components/Tables/TableProcessMovement';
// import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/Buttons/DefaultButton';
import { useNavigate, useParams } from 'react-router-dom';
import Flex from 'components/styled/Containers/Flex';
import Text from 'components/styled/Texts/Text';
import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import { toast } from 'react-toastify';
import { getTaskById } from 'services/http/task';
import { ITask } from 'types/Task';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';

interface ITableObject {
  date?: string;
  text?: string;
}

const ProcessMovement = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [tableBodyState, setTableBodyState] = useState<ITableObject[][]>([]);

  const {
    data: taskData,
    isLoading: isTaskLoading,
    isRefetching,
  } = useQuery<ITask, AxiosError<ResponseErrors>, ITask>(
    ['getTaskById'],
    () => getTaskById(id!),
    {
      onSuccess: (res) => {
        const tableData: ITableObject[][] = [];

        const originSector = res?.movements?.map((movement) => {
          return {
            date: format(new Date(movement.modified_date!), 'dd/MM/yyyy'),
            text: movement.organization_unit_in,
          };
        });

        const destinySector = res?.movements?.map((movement) => {
          return {
            date: format(new Date(movement.creation_date!), 'dd/MM/yyyy'),
            text: movement.organization_unit_to,
          };
        });

        tableData.push(originSector, destinySector);

        setTableBodyState(tableData!);
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  console.log(taskData);

  const tableHeaders = ['Setor de Origem', 'Setor de Destino'];
  const columnsSizesInPercentage = [35, 65];
  const areColumnsEquallySized = false;

  return (
    <>
      {(isTaskLoading || isRefetching) && <LoadingModal />}
      <Flex
        width="100%"
        flexDirection="column"
        justifyContent="center"
        px={{
          xxsm: '0rem',
          xsm: '0rem',
          sm: '2rem',
          md: '4rem',
          lg: '8rem',
          xl: '10rem',
          '2xl': '10rem',
        }}
      >
        <Flex
          p="1rem"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
          position="relative"
        >
          <Flex
            alignSelf={{
              xxsm: 'center',
              xsm: 'center',
              md: 'start',
            }}
          >
            <DefaultButton
              mb="1rem"
              height="2.125rem"
              minWidth="5.75rem"
              backgroundColor="#D4D8DE"
              border="none"
              borderRadius="100px"
              onClick={() => navigate('/')}
              // style={{ alignSelf: 'start' }}
            >
              <Img
                src="/icons/arrow_left.svg"
                size="0.75rem"
                mr="0.25rem"
              ></Img>
              Voltar
            </DefaultButton>
          </Flex>

          <Text
            mb="0.375rem"
            textAlign="center"
            fontSize="1.1rem"
            fontWeight="400"
            color="dark-primary-700"
          >
            Número do Processo
          </Text>
          <Flex mb="1.875rem" style={{ placeItems: 'center' }}>
            <Text
              textAlign="center"
              px={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '3.75rem',
              }}
              fontSize="1.8rem"
              fontWeight="700"
              color="green-primary-700"
            >
              Processo: {taskData?.code}
            </Text>
          </Flex>

          <Flex
            justifyContent="space-between"
            alignItems="center"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
              lg: 'row',
            }}
            width={{
              xxsm: '100%',
              xsm: '100%',
              sm: '90%',
              md: '90%',
              lg: '90%',
            }}
            mb="4rem"
            border="2px solid #D9D9D9"
            p={{
              xxsm: '0.5rem',
              xsm: '0.5rem',
              md: '0.5rem',
              lg: '2rem',
            }}
            borderRadius="1rem"
            backgroundColor="#F0F0F0"
            style={{ wordWrap: 'break-word' }}
          >
            <Flex
              width="100%"
              justifyContent="center"
              alignItems={{
                xxsm: 'center',
                xsm: 'center',
                md: 'center',
                lg: 'start',
              }}
              flexDirection="column"
            >
              <Text
                mb="0.875rem"
                width="75%"
                fontSize={{
                  xxsm: '0.8rem',
                  xsm: '0.9rem',
                  md: '1rem',
                }}
                fontWeight="400"
                color="dark-primary-700"
              >
                Tipo de Processo:{' '}
                <Text as="b" width="100%">
                  Licenciamento
                </Text>{' '}
              </Text>
              <Text
                mb="0.875rem"
                width="75%"
                fontSize={{
                  xxsm: '0.8rem',
                  xsm: '0.9rem',
                  md: '1rem',
                }}
                fontWeight="400"
                color="dark-primary-700"
              >
                Interessado:{' '}
                <Text as="b">
                  {taskData?.property?.local_representatives[0]?.name
                    ? taskData?.property?.local_representatives[0]?.name
                    : 'Nenhum interessado'}
                </Text>{' '}
              </Text>
            </Flex>

            <Flex justifyContent="center" alignItems="center" width="100%">
              <Div
                as="hr"
                width={{
                  xxsm: '0%',
                  xsm: '0%',
                  md: '25%',
                  lg: '25%',
                }}
                transform="rotate(90deg)"
                display={{
                  xxsm: 'none',
                  xsm: 'none',
                  md: 'block',
                  lg: 'block',
                }}
                color="#CED4DB"
              />
            </Flex>

            <Flex
              width="100%"
              justifyContent="center"
              alignItems={{
                xxsm: 'center',
                xsm: 'center',
                md: 'center',
                lg: 'end',
              }}
              flexDirection="column"
            >
              <Text
                mb="0.875rem"
                width="75%"
                fontSize={{
                  xxsm: '0.8rem',
                  xsm: '0.9rem',
                  md: '1rem',
                }}
                fontWeight="400"
                color="dark-primary-700"
              >
                Situação:{' '}
                <Text as="b">
                  {
                    SolicitationEnum[
                      taskData?.status as keyof typeof SolicitationEnum
                    ]
                  }
                </Text>{' '}
              </Text>
              <Text
                mb="0.875rem"
                width="75%"
                fontSize={{
                  xxsm: '0.8rem',
                  xsm: '0.9rem',
                  md: '1rem',
                }}
                fontWeight="400"
                color="dark-primary-700"
              >
                Empreendimento: <Text as="b">{taskData?.property?.name}</Text>{' '}
              </Text>
            </Flex>
          </Flex>

          <H3
            textAlign="center"
            mb="1.875rem"
            fontSize="1.375rem"
            fontWeight="700"
            color="dark-primary-700"
          >
            Movimentação do Processo
          </H3>
          <Div width="100%" mb="4rem">
            <TableProcessMovement
              tableBody={tableBodyState}
              tableHeaders={tableHeaders}
              areColumnsEquallySized={areColumnsEquallySized}
              columnsSizesInPercentage={columnsSizesInPercentage}
            ></TableProcessMovement>
          </Div>

          <Flex
            mb="1.875rem"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
            }}
          >
            <Flex
              alignItems="center"
              justifyContent="center"
              mr="0.5rem"
              fontWeight="400"
              color="dark-primary-700"
            >
              Status:
            </Flex>
            <Flex
              textAlign="center"
              alignItems="center"
              justifyContent="center"
              minHeight="2.5rem"
              px="10%"
              backgroundColor="green-primary-700"
              color="white"
              fontWeight="600"
              fontSize={{
                xxsm: '0.8rem',
                xsm: '0.9rem',
                md: '1rem',
              }}
              width={{
                xxsm: '12rem',
                xsm: '12rem',
                md: '17.375rem',
              }}
              borderRadius="100px"
            >
              {
                SolicitationEnum[
                  taskData?.status as keyof typeof SolicitationEnum
                ]
              }
            </Flex>
          </Flex>
          <Text
            mb="2.5rem"
            width="80%"
            textAlign="center"
            fontWeight="400"
            color="dark-primary-700"
          >
            Ficará disponível para visualização e impressão somente após
            aprovação do processo
          </Text>
          <Flex>
            <Img mr="0.5rem" src="/icons/printer_icon.svg"></Img>
            <Text color="dark-primary-100">Imprimir</Text>
          </Flex>
        </Flex>
      </Flex>
    </>
  );
};

export { ProcessMovement };
