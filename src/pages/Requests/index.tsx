/* eslint-disable @typescript-eslint/no-unused-vars */
import DivCenter from '../../components/styled/Containers/CenterDiv';
import Text from '../../components/styled/Texts/Text';
import Flex from '../../components/styled/Containers/Flex';
import Button from '../../components/Buttons/DefaultButton';
import React, { useState } from 'react';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import User from 'types/User';
import { IPaginate } from 'types/Pagination';
import { toast } from 'react-toastify';
import { getAllUsers, IGetAllUsersQuery } from 'services/http/user';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import { LoadingModal } from 'components/LoadingModal';
import DataTable from 'components/Tables/DataTable';
import { Pagination, TableHeader } from 'components/Tables/DataTable/types';
import { useForm } from 'react-hook-form';
import FormInput from 'components/Inputs/FormInput';
import MaskedInput from 'components/Inputs/MaskedInput';
import FormSelect from 'components/Selects/FormSelect';
import Label from 'components/styled/Containers/Labels';
import Div from 'components/styled/Containers/Div';
import { TableWithGap } from 'components/Tables/TableWithGap';
import Modal from 'components/Modal';
import Grid from 'components/styled/Containers/Grid';
import H3 from 'components/styled/Texts/H3';
import Img from 'components/styled/Images/Img';

interface ITableObject {
  date: string;
  text: string;
}

interface IUsersDataTable {
  id: string;
  name: string;
  cpf: string;
  institution?: string;
  organizationalUnit: JSX.Element;
  status: JSX.Element;
  actions: JSX.Element;
}

interface IFilter {
  dateSolic: string;
  processNumber: string;
  process: string;
  orderingStatus: { id: string; label: string };
  ordering: { id: string; label: string };
}

const Requests = () => {
  const tableHeaders = ['Teste', 'Teste2'];
  const tableBody: ITableObject[][] = [
    [
      { date: '11/11/1111', text: 'Linha 1' },
      { date: '11/11/1111', text: 'Linha 2' },
      { date: '11/11/1111', text: 'Linha 3' },
      { date: '11/11/1111', text: 'Linha 4' },
    ],
    [
      { date: '11/11/1111', text: 'Linha -1' },
      { date: '11/11/1111', text: 'Linha -2' },
      { date: '11/11/1111', text: 'Linha -3' },
    ],
  ];
  const areColumnsEquallySized = false;
  const columnsSizesInPercentage = [25, 75];

  const [solicitations, setSolicitations] = useState<Array<IUsersDataTable>>(
    [],
  );
  const [pages, setPages] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
  });
  const maxRowNumber = 10;
  const [query, setQuery] = useState<IGetAllUsersQuery>();
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showViewProcessModal, setShowViewProcessModal] =
    useState<boolean>(false);

  const methods = useForm<IFilter>();

  const tableHeader: Array<TableHeader> = [
    { label: 'Data da solicitação' },
    { label: 'Número do Processo' },
    { label: 'Processo' },
    { label: 'Visualizar Processo' },
    { label: 'Status' },
  ];

  const statusFormatted = (statusText: string) => {
    return (
      <Flex justifyContent="center">
        <Flex
          alignItems="center"
          justifyContent="flex-start"
          width={{
            xxsm: '8rem',
            xsm: '10rem',
            md: '15rem',
          }}
          height="2rem"
          ml="0.75rem"
          border="0px"
          borderRadius="1rem"
          color="#fff"
          pl="1rem"
          backgroundColor={
            statusText === 'Enviado para aprovação'
              ? 'dark-primary-400'
              : 'green-check'
          }
        >
          <Text
            fontWeight="600"
            fontSize={{
              xxsm: '0.6rem',
              xsm: '0.6rem',
              md: '0.8rem',
            }}
          >
            {statusText}
          </Text>
        </Flex>
      </Flex>
    );
  };

  const actions = (id: string) => {
    return (
      <Flex
        justifyContent={{
          xxsm: 'flex-end',
          xsm: 'flex-end',
          md: 'flex-end',
          lg: 'center',
        }}
        width="55%"
      >
        <Div
          onClick={() => setShowViewProcessModal(!showViewProcessModal)}
          cursor="pointer"
        >
          <img
            id="downloadIcon"
            src="/icons/document_download_icon.svg"
            height="28rem"
            alt="download"
          />
        </Div>
      </Flex>
    );
  };

  const { isLoading: areUsersLoading, isRefetching } = useQuery<
    IPaginate<User>,
    AxiosError<ResponseErrors>,
    IPaginate<User>
  >(
    ['getAllUsers', pages, query],
    () =>
      getAllUsers({
        limit: maxRowNumber,
        offset: (pages.currentPage - 1) * maxRowNumber,
        ...query,
      }),
    {
      onSuccess: (res) => {
        const dataForTable: Array<any> = [];

        res?.results.forEach(() => {
          const temp = {
            id: 'testeID',
            dateSolic: '00/00/0000',
            processNumber: '0000000000000',
            process: 'Cadastro Nova Propriedade',
            showProcess: actions,
            status: statusFormatted('Enviado para aprovação'),
          };
          dataForTable.push(temp);
        });
        setSolicitations(dataForTable);
        setPages({
          currentPage: pages.currentPage,
          totalPages: Math.ceil(res?.count / maxRowNumber),
        });
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const openModal = () => {
    setTimeout(() => {
      setShowModal((prev) => !prev);
      methods.reset();
    }, 100);
  };

  const handleFilter = () => {
    setPages({
      currentPage: 1,
      totalPages: 0,
    });

    openModal();
  };

  return (
    <>
      {(areUsersLoading || isRefetching) && <LoadingModal />}
      <DivCenter width="100%">
        <Modal width="75%" show={showViewProcessModal}>
          <Flex
            padding="2rem"
            alignItems="center"
            justifyContent="center"
            flexDirection="column"
            position="relative"
          >
            <Img
              onClick={() => setShowViewProcessModal(false)}
              cursor="pointer"
              src="/icons/x.png"
              position="absolute"
              right="1rem"
              top="1rem"
            ></Img>
            <Text mb="0.375rem">Número do Processo</Text>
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
              <Text px="3.75rem" fontSize="1.5rem">
                LO-001/2023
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
              <Text mb="0.875rem">
                Tipo de Processo: <Text as="b">Licenciamento</Text>{' '}
              </Text>
              <Text mb="0.875rem">
                Interessado:{' '}
                <Text as="b">Interessado: Almeirim Industrial LTDA </Text>{' '}
              </Text>
              <Text mb="0.875rem">
                Situação: <Text as="b">Em análise</Text>{' '}
              </Text>
              <Text mb="0.875rem">
                Empreendimento: <Text as="b">Almeirim Industrial LTDA</Text>{' '}
              </Text>
            </Grid>

            <Div my="1.875rem" as="hr" width="100%" />

            <H3 mb="1.875rem">Movimentação do Processo</H3>

            <Div maxWidth="896px" width="100%" mb="2.75rem">
              <TableWithGap
                tableBody={tableBody}
                tableHeaders={tableHeaders}
                areColumnsEquallySized={areColumnsEquallySized}
                columnsSizesInPercentage={columnsSizesInPercentage}
              ></TableWithGap>
            </Div>

            <Flex
              mb="1.875rem"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              <Flex alignItems="center" justifyContent="center" mr="0.5rem">
                Status:
              </Flex>
              <Flex
                alignItems="center"
                justifyContent="center"
                minHeight="2.125rem"
                px="10%"
                backgroundColor="dark-primary-100"
                width={{
                  xxsm: '12rem',
                  xsm: '12rem',
                  md: '17.375rem',
                }}
                borderRadius="100px"
              >
                Aguardando processo
              </Flex>
            </Flex>

            <Text mb="2.5rem" width="80%" textAlign="center">
              Ficará disponível para visualização e impressão Somente após
              aprovação do processo
            </Text>

            <Flex>
              <Img mr="0.5rem" src="/icons/printer_icon.svg"></Img>
              <Text color="dark-primary-100">Imprimir</Text>
            </Flex>
          </Flex>
        </Modal>

        <Flex
          width="100%"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
        >
          <Text
            as="h1"
            color="green-primary-700"
            fontSize={{
              xxsm: '1.2rem',
              xsm: '1.5rem',
              sm: '1.7rem',
              lg: '2rem',
            }}
            textAlign="center"
            mr={{
              xxsm: '0rem',
              xsm: '0rem',
              md: '2rem',
            }}
          >
            Minhas Solicitações
          </Text>
          <Flex position="relative" alignItems="center" justifyContent="center">
            <Flex
              alignItems="center"
              justifyContent="center"
              cursor="pointer"
              onClick={openModal}
            >
              <img
                id="filterIcon"
                src="/icons/filter.svg"
                height="20px"
                alt="filter"
              />

              <Text fontWeight="700" color="dark-primary-600">
                Filtro
              </Text>
            </Flex>

            {showModal ? (
              <form
                onSubmit={methods.handleSubmit(handleFilter)}
                className="formFilter"
              >
                <Flex
                  justifyContent="center"
                  alignItems="center"
                  width={{
                    xxsm: '16rem',
                    xsm: '19rem',
                    md: '22rem',
                    lg: '25rem',
                  }}
                  position="absolute"
                  top="2rem"
                  left={{
                    xxsm: '-8rem',
                    xsm: '-8rem',
                    md: '-12rem',
                    lg: '-10rem',
                    xl: '0rem',
                  }}
                  background="#FFFFFF"
                  borderRadius="0.5rem"
                  className="shadow"
                >
                  <Div
                    py="0.75rem"
                    position="absolute"
                    right="3%"
                    top="0%"
                    onClick={openModal}
                    cursor="pointer"
                  >
                    <img src={'/icons/x.png'} height="10px" alt="close" />
                  </Div>
                  <Flex
                    width="100%"
                    height="100%"
                    py="1rem"
                    px="1rem"
                    flexDirection="column"
                    justifyContent="center"
                  >
                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Data da solicitação:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label={''}
                        register={methods.register}
                        validationName="dateSolic"
                        errors={methods.formState.errors?.dateSolic}
                        border="1px solid #9CDBAD"
                      />
                    </Label>
                    <Label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                      >
                        Número do processo:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={methods.register}
                        validationName="processNumber"
                        errors={methods.formState.errors?.processNumber}
                        border="1px solid #9CDBAD"
                      />
                    </Label>
                    <Label>
                      <Text fontSize="0.9rem" fontWeight="600" color="#353D49">
                        Processo:
                      </Text>
                      <FormInput
                        type="text"
                        width="100%"
                        height="2.5rem"
                        label=""
                        register={methods.register}
                        validationName="process"
                        errors={methods.formState.errors?.process}
                        border="1px solid #9CDBAD"
                      />
                    </Label>

                    <Label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                      >
                        Status:
                      </Text>
                      <FormSelect
                        label=""
                        options={[
                          { id: '', label: '' },
                          { id: 'approval', label: 'Enviado para aprovação' },
                          { id: 'Protocoled', label: 'Protocolado' },
                          { id: 'adjustment', label: 'Solicitado ajuste' },
                          { id: 'approved', label: 'Licença Aprovada' },
                        ]}
                        formContext={methods}
                        validationName="orderingStatus"
                        errors={methods.formState.errors?.ordering}
                        inputStyles={{
                          border: '1px solid #9CDBAD',
                          height: '2.5rem',
                        }}
                        optionStyles={{
                          border: '1px solid #9CDBAD',
                        }}
                      />
                    </Label>

                    <Label>
                      <Text
                        fontSize="0.9rem"
                        fontWeight="600"
                        color="#353D49"
                        mt={{ xsm: '1.1rem', sm: '0', md: '0' }}
                      >
                        Ordenar por:
                      </Text>
                      <FormSelect
                        label=""
                        options={[
                          { id: '', label: '' },
                          { id: '-date_joined', label: 'Mais recente' },
                          { id: 'dateSolic', label: 'Data da solicitação' },
                          { id: 'processNumber', label: 'Número do processo' },
                          {
                            id: 'process',
                            label: 'Processo',
                          },
                          {
                            id: 'status',
                            label: 'Status',
                          },
                        ]}
                        defaultValue={
                          showModal
                            ? {
                                id: '-date_joined',
                                label: 'Mais recente',
                              }
                            : undefined
                        }
                        formContext={methods}
                        validationName="ordering"
                        errors={methods.formState.errors?.ordering}
                        inputStyles={{
                          border: '1px solid #9CDBAD',
                          height: '2.5rem',
                        }}
                        optionStyles={{
                          border: '1px solid #9CDBAD',
                        }}
                      />
                    </Label>

                    <Flex py="1rem" justifyContent="flex-end">
                      {/* <DefaultButtonBlack
                        type="button"
                        width="6rem"
                        onClick={() => methods.reset()}
                      >
                        Limpar
                      </DefaultButtonBlack> */}
                      <Button
                        type="submit"
                        backgroundColor="blue-positive"
                        width="6rem"
                      >
                        Aceitar
                      </Button>
                    </Flex>
                  </Flex>
                </Flex>
              </form>
            ) : null}
          </Flex>
        </Flex>
        <Flex
          width="90%"
          my="1rem"
          justifyContent="center"
          alignContent="center"
          flexDirection={{
            xxsm: 'column',
            xsm: 'column',
            md: 'row',
          }}
          alignItems="center"
          marginBottom="-5px"
        >
          <DataTable
            tableHeader={tableHeader}
            tableData={solicitations}
            columns={[
              'dateSolic',
              'processNumber',
              'process',
              'showProcess',
              'status',
            ]}
            hasPagination={true}
            pagination={pages}
            setPagination={setPages}
          ></DataTable>
        </Flex>
        <Flex marginTop="2rem">
          <Link to="/">
            <Button
              backgroundColor="dark-primary-200"
              type="submit"
              width={{
                xxsm: '10rem',
                xsm: '10rem',
                sm: '10rem',
                md: '12rem',
                lg: '15rem',
              }}
              name="cadastrarUsuario"
            >
              Voltar
            </Button>
          </Link>
        </Flex>
      </DivCenter>
    </>
  );
};

export default Requests;
