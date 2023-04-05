import React, { useState } from 'react';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import { TableWithDetails } from 'components/Tables/TableWithDetails';
import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';
import Div from 'components/styled/Containers/Div';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import { useNavigate, useParams } from 'react-router-dom';
import Label from 'components/styled/Containers/Labels';
import { useMutation, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import {
  ILicensePdf,
  getLicensePdfById,
  getTaskById,
} from 'services/http/task';
import { ITask } from 'types/Task';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import { SolicitationEnum } from 'utils/enums/solicitations.enum';
import { format } from 'date-fns';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import { ROUTES } from 'utils/routes';

interface ITableObject {
  creation_date?: string;
  modified_date?: string;
  organization_unit_in?: string;
  organization_unit_to?: string;
  days?: number;
}

interface IProcessForm {
  date?: string;
  responsible?: string;
  dispatch?: string;
}

const AttendantMovement = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [tableBodyState, setTableBodyState] = useState<ITableObject[][]>([]);
  const [base64File, setBase64File] = useState('');

  const { register, setValue } = useForm<IProcessForm>();

  const handleSets = (data: ITask, index: number) => {
    if (!data) return;

    setValue(
      'date',
      format(new Date(data.movements[index].modified_date!), 'dd/MM/yyyy'),
    );
    setValue('dispatch', data?.dispatch);
    setValue('responsible', data?.property.name);
  };

  const { mutate: getLicensePdf, isLoading: isPdfLoading } = useMutation<
    ILicensePdf,
    AxiosError<ResponseErrors>,
    string
  >((taskId) => getLicensePdfById(taskId), {
    onSuccess: (res) => {
      setBase64File(res.file);
    },
    onError: (error) => toast.error(parseErrors(error)),
  });

  const {
    data: taskData,
    isLoading: isTaskLoading,
    isRefetching,
  } = useQuery<ITask, AxiosError<ResponseErrors>, ITask>(
    ['getTaskById'],
    () => getTaskById(id!),
    {
      onSuccess: (res) => {
        if (res.status === 'licenca_emitida') {
          getLicensePdf(res.id);
        }

        const tableData: ITableObject[][] = [];

        if (res.movements.length >= 1) {
          const allColumns = res?.movements?.map((movement) => {
            return {
              modified_date: format(
                new Date(movement.modified_date!),
                'dd/MM/yyyy',
              ),
              organization_unit_in: movement.organization_unit_in,
              creation_date: format(
                new Date(movement.creation_date!),
                'dd/MM/yyyy',
              ),
              organization_unit_to: movement.organization_unit_to,
              days: movement.days,
            };
          });

          tableData.push(allColumns);

          setTableBodyState(tableData!);
        } else {
          setTableBodyState([]);
        }
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const tableHeaders = [
    'Setor de Origem',
    'Setor de Destino',
    'Qtd. dias / Detalhes',
  ];
  const columnsSizesInPercentage = [35, 65];
  const areColumnsEquallySized = true;

  return (
    <>
      {(isTaskLoading || isRefetching || isPdfLoading) && <LoadingModal />}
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
          <DefaultButton
            height="2.125rem"
            minWidth="5.75rem"
            backgroundColor="#D4D8DE"
            border="none"
            borderRadius="100px"
            onClick={() => navigate(ROUTES.processes)}
            style={{ alignSelf: 'start', cursor: 'pointer' }}
          >
            <Img src="/icons/arrow_left.svg" size="0.75rem" mr="0.25rem"></Img>
            Voltar
          </DefaultButton>
          <Text
            mb="0.375rem"
            fontWeight="400"
            color="dark-primary-800"
            textAlign="center"
          >
            Número do Processo
          </Text>
          <Flex
            minHeight="4.125rem"
            backgroundColor="#ECEDF1"
            maxWidth={{
              xxsm: '200px',
              xsm: '291px',
              md: '291px',
            }}
            mb="1.875rem"
            borderRadius="15px"
            style={{ placeItems: 'center' }}
          >
            <Text
              textAlign="center"
              px={{
                xxsm: '1rem',
                xsm: '1rem',
                sm: '2rem',
                md: '3.75rem',
              }}
              fontWeight="600"
              fontSize="1.5rem"
              color="dark-primary-800"
            >
              {taskData?.process_number}
            </Text>
          </Flex>

          <Grid
            gridTemplateColumns={{
              xxsm: '1fr',
              xsm: '1fr',
              md: '1fr 1fr',
            }}
            width="90%"
          >
            <Text
              mb="0.875rem"
              fontWeight="400"
              color="dark-primary-800"
              textAlign={{
                xxsm: 'center',
                xsm: 'center',
                md: 'left',
              }}
            >
              Tipo de Processo: <Text as="b">Licenciamento</Text>{' '}
            </Text>
            <Text
              mb="0.875rem"
              fontWeight="400"
              color="dark-primary-800"
              textAlign={{
                xxsm: 'center',
                xsm: 'center',
                md: 'left',
              }}
            >
              Representante Legal:{' '}
              <Text as="b">
                {taskData?.property?.local_representatives[0]?.name
                  ? taskData?.property?.local_representatives[0]?.name
                  : 'Nenhum interessado'}
              </Text>{' '}
            </Text>
            <Text
              mb="0.875rem"
              fontWeight="400"
              color="dark-primary-800"
              textAlign={{
                xxsm: 'center',
                xsm: 'center',
                md: 'left',
              }}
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
              fontWeight="400"
              color="dark-primary-800"
              textAlign={{
                xxsm: 'center',
                xsm: 'center',
                md: 'left',
              }}
            >
              Propriedade: <Text as="b">{taskData?.property.name}</Text>{' '}
            </Text>
          </Grid>

          <Div
            my="1.875rem"
            as="hr"
            width="100%"
            backgroundColor="dark-primary-600"
          />

          <H3
            textAlign="center"
            mb="1.875rem"
            fontSize="1.375rem"
            fontWeight="700"
            color="dark-primary-700"
          >
            Movimentação do Processo
          </H3>

          <Div width="100%" mb="2.75rem">
            {tableBodyState.length >= 1 ? (
              <>
                <TableWithDetails
                  tableBody={tableBodyState}
                  tableHeaders={tableHeaders}
                  areColumnsEquallySized={areColumnsEquallySized}
                  columnsSizesInPercentage={columnsSizesInPercentage}
                  handleSets={handleSets}
                  task={taskData}
                >
                  <>
                    <form>
                      <Flex
                        width="100%"
                        justifyContent="center"
                        alignItems="center"
                        flexDirection={{
                          xxsm: 'column',
                          xsm: 'column',
                          md: 'row',
                        }}
                        pb="2rem"
                      >
                        <Label
                          width={{
                            xxsm: '100%',
                            xsm: '100%',
                            md: '50%',
                          }}
                        >
                          <Text
                            fontSize="1rem"
                            fontWeight="400"
                            color="dark-primary-800"
                          >
                            Data
                          </Text>
                          <FormInput
                            type="text"
                            width="100%"
                            height="3rem"
                            border="1px solid #DCDCDC"
                            backgroundColor="#ECEDF1"
                            fontWeight="400"
                            color="dark-primary-800"
                            borderRadius="0.6rem"
                            fontSize="1rem"
                            disabled
                            label=""
                            register={register}
                            validationName="date"
                          />
                        </Label>

                        <Label width="100%">
                          <Text
                            fontSize="1rem"
                            fontWeight="400"
                            color="dark-primary-800"
                          >
                            Responsável
                          </Text>
                          <FormInput
                            type="text"
                            width="100%"
                            height="3rem"
                            border="1px solid #DCDCDC"
                            backgroundColor="#ECEDF1"
                            fontWeight="400"
                            color="dark-primary-800"
                            borderRadius="0.6rem"
                            fontSize="1rem"
                            disabled
                            label=""
                            register={register}
                            validationName="responsible"
                          />
                        </Label>

                        <Label width="100%">
                          <Text
                            fontSize="1rem"
                            fontWeight="400"
                            color="dark-primary-800"
                          >
                            Despacho
                          </Text>
                          <FormInput
                            type="text"
                            width="100%"
                            height="3rem"
                            border="1px solid #DCDCDC"
                            backgroundColor="#ECEDF1"
                            fontWeight="400"
                            color="dark-primary-800"
                            borderRadius="0.6rem"
                            fontSize="1rem"
                            disabled
                            label=""
                            register={register}
                            validationName="dispatch"
                          />
                        </Label>
                      </Flex>
                    </form>
                  </>
                </TableWithDetails>
              </>
            ) : (
              <>
                <Flex width="100%" justifyContent="center" alignItems="center">
                  <Text
                    fontSize="1rem"
                    fontWeight="400"
                    color="dark-primary-800"
                    textAlign="center"
                  >
                    Processo sem movimentação...
                  </Text>
                </Flex>
              </>
            )}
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
              color="dark-primary-800"
            >
              Status:
            </Flex>
            <Flex
              alignItems="center"
              justifyContent="center"
              minHeight="2.125rem"
              px="10%"
              color="dark-primary-800"
              backgroundColor="dark-primary-100"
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
            color="dark-primary-800"
          >
            Ficará disponível para visualização e impressão somente após
            aprovação do processo
          </Text>

          {taskData?.status !== 'licenca_emitida' ? (
            <>
              <Flex cursor="not-allowed">
                <Img
                  mr="0.5rem"
                  color="dark-primary-800"
                  cursor="not-allowed"
                  src="/icons/printer_icon.svg"
                ></Img>

                <Text fontWeight="500" color="dark-primary-100">
                  Visualizar
                </Text>
              </Flex>
            </>
          ) : (
            <>
              <Flex
                as="a"
                href={`data:application/pdf;base64,${base64File}`}
                download
                style={{ textDecoration: 'none' }}
                cursor="pointer"
              >
                <Img
                  mr="0.5rem"
                  color="dark-primary-800"
                  cursor="pointer"
                  src="/icons/printer_icon_black.svg"
                ></Img>

                <Text fontWeight="500" color="dark-primary-800">
                  Visualizar
                </Text>
              </Flex>
            </>
          )}
        </Flex>
      </Flex>
    </>
  );
};

export { AttendantMovement };
