import { useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  getSupportTable,
  IPostSupportTable,
  postSupportTable,
  patchSupportTable,
} from 'services/http/supportTable';
import { ISupportTable } from 'types/SupportTable';
import { SupportTableEnum } from 'utils/enums/supportTable.enum';
import { ResponseErrors, parseErrors } from 'utils/parseErrors';
import GridNone from 'components/styled/Containers/GridNone';
import { IRequirement } from 'types/Requirement';
import {
  getAllRequirements,
  newRequirement,
  putRequirement,
} from 'services/http/requirement';
import { dataUrlToFile, toBase64 } from 'utils/file';
import { IPaginate } from 'types/Pagination';
import { LoadingModal } from 'components/LoadingModal';

interface LicenseTypeListItem {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: string;
  validity?: number;
  code?: string | null;
}

const LicenseType = () => {
  const [licenseTypes, setLicenseTypes] = useState<Array<LicenseTypeListItem>>(
    [],
  );

  const [file, setFile] = useState<File | null>(null);

  const [selectedLicenseType, setSelectedLicenseType] =
    useState<LicenseTypeListItem | null>(null);

  const [showModal, setShowModal] = useState<boolean>(false);

  const { isLoading: isLicenseTypeListLoading } = useQuery<
    ISupportTable[],
    AxiosError<ResponseErrors>,
    ISupportTable[]
  >(
    ['getLicenseTypes'],
    () =>
      getSupportTable({
        type: SupportTableEnum.TipologiaDaLicenca,
        active: true,
      }),
    {
      onSuccess: (res) => {
        setLicenseTypes(res);
      },
      onError: (error) => toast.error(parseErrors(error)),
      refetchOnMount: 'always',
    },
  );

  const { mutate: createRequirement, isLoading: isCreateRequirementLoading } =
    useMutation<IRequirement, AxiosError<ResponseErrors>, IRequirement>(
      (requirement) => newRequirement(requirement),
      {
        onError: (error) => {
          toast.error(parseErrors(error));
        },
      },
    );

  const {
    mutate: createSupportTableMutation,
    isLoading: isCreateSupportTableLoading,
  } = useMutation<
    ISupportTable,
    AxiosError<ResponseErrors>,
    { body: IPostSupportTable; file: string; fileName: string }
  >((supportTable) => postSupportTable(supportTable.body), {
    onSuccess: (res, supportTable) => {
      createRequirement({
        support_table: res.id,
        validity: res.validity,
        file: supportTable.file,
        file_name: supportTable.fileName,
      });

      setLicenseTypes([...licenseTypes, res]);

      setSelectedLicenseType(null);
      setShowModal(false);
      setFile(null);
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const { mutate: updateRequirement, isLoading: isUpdateRequirementLoading } =
    useMutation<
      IRequirement,
      AxiosError<ResponseErrors>,
      { body: Partial<IRequirement>; id: string; file: string }
    >((requirement) => putRequirement(requirement.id, requirement.body), {
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    });

  const {
    data: requirementByTypologyId,
    mutate: getRequirementByTypologyId,
    isLoading: isGetRequirementLoading,
  } = useMutation<IPaginate<IRequirement>, AxiosError<ResponseErrors>, string>(
    (typologyId) =>
      getAllRequirements({ offset: 0, limit: 999, support_table: typologyId }),
    {
      onSuccess: async (res) => {
        const base64ToFile = await dataUrlToFile(
          res.results[0].file,
          res.results[0].file_name,
        );
        setFile(base64ToFile);
      },
      onError: (error) => {
        toast.error(parseErrors(error));
      },
    },
  );

  const {
    mutate: updateLicenseTypeMutation,
    isLoading: isUpdateLicenseLoading,
  } = useMutation<
    ISupportTable,
    AxiosError<ResponseErrors>,
    { supportTable: Partial<IPostSupportTable>; id: string; file: string }
  >((mutation) => patchSupportTable(mutation.supportTable, mutation.id), {
    onSuccess: (res, supportTable) => {
      updateRequirement({
        body: {
          validity: res.validity,
          file: supportTable.file,
          file_name: file?.name,
        },
        id: requirementByTypologyId?.results[0].id || '',
        file: supportTable.file,
      });
    },
    onError: (error) => {
      toast.error(parseErrors(error));
    },
  });

  const createLicenseType = async (newLicenseType: LicenseTypeListItem) => {
    if (file?.type !== 'application/pdf')
      return toast.error('O arquivo deve ser um pdf');

    let fileBase64 = file ? await toBase64(file) : null;

    createSupportTableMutation({
      body: {
        name: newLicenseType.name!,
        type: SupportTableEnum.TipologiaDaLicenca,
        validity: newLicenseType.validity!,
        active: true,
        code: selectedLicenseType?.code,
      },
      file: fileBase64 as string,
      fileName: file?.name || '',
    });
  };

  const updatedLicenseType = async (
    edittedLicenseType: LicenseTypeListItem,
  ) => {
    if (file?.type !== 'application/pdf')
      return toast.error('O arquivo deve ser um pdf');
    let fileBase64 = file ? await toBase64(file) : null;

    updateLicenseTypeMutation(
      {
        supportTable: {
          name: edittedLicenseType.name!,
          validity: edittedLicenseType.validity!,
        },
        id: edittedLicenseType.id!,
        file: fileBase64 as string,
      },
      {
        onSuccess: () => {
          const changedlicenseTypes = [...licenseTypes];

          const index = licenseTypes.findIndex(
            (applicantType) => applicantType.id === edittedLicenseType.id,
          );

          changedlicenseTypes.splice(index, 1, edittedLicenseType);

          setLicenseTypes(changedlicenseTypes);

          setSelectedLicenseType(null);
          setShowModal(false);
        },
      },
    );
  };

  const updatedLicenseTypeStatus = async (id: string, index: number) => {
    const updatedlicenseTypes = { ...licenseTypes[index] };
    updateLicenseTypeMutation(
      {
        supportTable: { active: !updatedlicenseTypes.active! },
        id: id,
        file: 'file',
      },
      {
        onSuccess: (res) => {
          const changedlicenseTypes = [...licenseTypes];

          updatedlicenseTypes.active = res.active;
          changedlicenseTypes.splice(index, 1, updatedlicenseTypes);

          setLicenseTypes(changedlicenseTypes);
        },
      },
    );
  };

  return (
    <Div mt="1rem" minHeight="90vh" overflowY="hidden">
      {(isGetRequirementLoading ||
        isCreateRequirementLoading ||
        isCreateSupportTableLoading ||
        isUpdateRequirementLoading ||
        isUpdateLicenseLoading ||
        isLicenseTypeListLoading) && <LoadingModal />}
      <Modal
        show={!!showModal}
        width="600px"
        height="300px"
        styleBody={{ mt: '-10rem' }}
      >
        <Flex
          width="100%"
          height="100%"
          p="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text
            fontSize={{
              xxsm: '1.5rem',
              xsm: '1.5rem',
              md: '1.8rem',
            }}
            textAlign="center"
            fontWeight="700"
          >
            Tipologia da Licença:{' '}
            {selectedLicenseType?.id ? 'Edição' : 'Criação'}
          </Text>

          <Div mt="1.5rem">
            <Text as="label" mt="1.5rem" fontWeight="600">
              Tipologia da Licença
            </Text>
            <Input
              type="text"
              value={selectedLicenseType?.name || ''}
              onChange={(e) => {
                setSelectedLicenseType({
                  ...selectedLicenseType,
                  name: e.target.value,
                });
              }}
              width="100%"
              height="2.5rem"
              pl="1rem"
              bg="dark-primary-50"
              border="1px solid #DCDCDC"
              borderRadius="0.6rem"
              fontSize="1rem"
            />
          </Div>

          <Flex flexDirection="column" alignSelf="center">
            <Text as="label" mt="1.5rem" fontWeight="600">
              Sigla
            </Text>
            <Input
              type="text"
              value={selectedLicenseType?.code || ''}
              onChange={(e) =>
                setSelectedLicenseType({
                  ...selectedLicenseType,
                  code: e.target.value,
                })
              }
              width="100%"
              height="2.5rem"
              pl="1rem"
              bg="dark-primary-50"
              border="1px solid #DCDCDC"
              borderRadius="0.6rem"
              fontSize="1rem"
              max="3"
            />
          </Flex>

          <Flex flexDirection="column" alignSelf="center">
            <Text as="label" mt="1.5rem" fontWeight="600">
              Vigência (em dias)
            </Text>
            <Input
              type="number"
              value={selectedLicenseType?.validity || ''}
              onChange={(e) =>
                setSelectedLicenseType({
                  ...selectedLicenseType,
                  validity: +e.target.value,
                })
              }
              width="100%"
              height="2.5rem"
              pl="1rem"
              bg="dark-primary-50"
              border="1px solid #DCDCDC"
              borderRadius="0.6rem"
              fontSize="1rem"
            />
          </Flex>
          <Flex
            mt="2rem"
            width="90%"
            height="80%"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            bg="dark-primary-50"
            borderRadius="0.625rem"
            border="2px dotted #ced4db"
            cursor="pointer"
            onClick={async () => {
              const tempInput = document.createElement('input');
              tempInput.type = 'file';
              tempInput.onchange = () => {
                if (!tempInput.files) {
                  return;
                }

                const newFile = tempInput.files[0];
                setFile(newFile);
              };
              tempInput.click();
            }}
          >
            <Img
              src="/icons/file_upload_icon.svg"
              height="65px"
              width="65px"
              cursor="pointer"
            />
            {file ? (
              <Text
                mt="1rem"
                color="blue-positive"
                fontWeight="bolder"
                fontSize="1.2rem"
              >
                {file.name}
              </Text>
            ) : (
              <>
                <Text
                  mt="1rem"
                  color="blue-positive"
                  fontWeight="bolder"
                  fontSize="1.2rem"
                >
                  Clique aqui
                </Text>
                <Text textAlign="center">
                  ou arraste o arquivo do <br /> documento
                </Text>
              </>
            )}
          </Flex>

          <Flex
            width="100%"
            mt="2rem"
            justifyContent="space-around"
            alignItems="center"
            flexDirection={{
              xxsm: 'column',
              xsm: 'column',
              md: 'row',
            }}
          >
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="2rem"
              letterSpacing="0.25rem"
              bg="dark-primary-100"
              fontSize="1rem"
              color="black"
              onClick={() => {
                setSelectedLicenseType(null);
                setShowModal(false);
                setFile(null);
              }}
            >
              Cancelar
            </DefaultButton>
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="2rem"
              letterSpacing="0.25rem"
              bg="green-primary-600"
              fontWeight="300"
              color="white"
              mt={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '0rem',
              }}
              onClick={() =>
                selectedLicenseType?.id
                  ? updatedLicenseType(selectedLicenseType!)
                  : createLicenseType(selectedLicenseType!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        // mt={{
        //   xxsm: '0.9rem',
        //   xsm: '1rem',
        //   sm: '2rem',
        //   '2xl': '3rem',
        // }}
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Tipologias de Licença
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              // xxsm: 'none',
              // xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Flex
              as="tr"
              mb="1rem"
              flexDirection={{
                xxsm: 'column',
                xsm: 'column',
                md: 'row',
              }}
            >
              <Div as="td" mr="0.25rem">
                <Link
                  to="/registrations/parameterizations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Parametrizações
                </Link>
              </Div>
              <Div as="td">
                <Img
                  src="/icons/chevron_left.svg"
                  style={{
                    transform: 'rotate(180deg)',
                  }}
                />
              </Div>
              <Div as="td" ml="0.25rem">
                <Text fontWeight="700">Tipologias de Licença</Text>
              </Div>
            </Flex>
            <GridNone as="tr" gridTemplateColumns="repeat(4, 1fr)">
              <Div as="th" justifySelf="start">
                Tipo do Licença
              </Div>
              <Div as="th" justifySelf="end" mr="1rem">
                Vigência
              </Div>
              <Div as="th" justifySelf="end" mr="3rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Editar
              </Div>
            </GridNone>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {licenseTypes.map((licenseType, index) => {
              return (
                <Grid
                  key={licenseType.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(4, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(4, 2rem)',
                    xsm: 'repeat(4, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xxsm: '1rem',
                    xsm: '0rem',
                    md: '0rem',
                  }}
                  maxHeight="15rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div
                    as="td"
                    // height="100%"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      sm: 'center',
                      md: 'left',
                    }}
                  >
                    <Text
                      fontWeight="700"
                      fontSize={{
                        xxsm: '0.75rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {licenseType.name}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    mr={{
                      xxsm: '0rem',
                      xsm: '0rem',
                      md: '1rem',
                    }}
                  >
                    <Text
                      fontWeight="700"
                      fontSize={{
                        xxsm: '0.9rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {licenseType.validity} Dias
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                  >
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        licenseType?.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updatedLicenseTypeStatus(licenseType.id!, index)
                      }
                    >
                      <Text color="white" fontSize="0.9rem">
                        {licenseType?.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xxsm: 'center',
                      xsm: 'center',
                      md: 'end',
                    }}
                    onClick={() => {
                      setSelectedLicenseType(licenseType);
                      getRequirementByTypologyId(licenseType.id!);
                      setShowModal(true);
                    }}
                  >
                    <Img src="/icons/black_edit_icon.svg" cursor="pointer" />
                  </Div>
                </Grid>
              );
            })}
          </Div>
        </Div>
        <Flex width="80%" mt="0.5rem" justifyContent="end">
          <Div
            width="fit-content"
            cursor="pointer"
            onClick={() => {
              setShowModal(true);
              setSelectedLicenseType({});
            }}
          >
            <Text
              textAlign="right"
              color="blue-positive"
              fontWeight="700"
              fontSize={{
                xxsm: '0.9rem',
                xsm: '0.9rem',
                sm: '0.9rem',
                md: '1rem',
                lg: '1.2rem',
              }}
              my="1rem"
            >
              + Adicionar novo item
            </Text>
          </Div>
        </Flex>
      </Flex>

      <Div
        display={{
          xxsm: 'none',
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
        mt="1rem"
      >
        <Img src="/icons/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default LicenseType;
