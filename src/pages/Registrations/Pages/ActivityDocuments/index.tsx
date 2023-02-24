import React, { useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import { AxiosError } from 'axios';
import { Link, useParams } from 'react-router-dom';
import {
  IActivityDocument,
  patchActivityDocument,
  postActivityDocument,
} from 'services/http/activity';
import { toast } from 'react-toastify';
import { useQuery } from '@tanstack/react-query';
import { getDocumentList } from 'services/http/document';
import { ResponseErrors } from 'utils/parseErrors';
import { ISupportTable } from 'types/SupportTable';
import GridNone from 'components/styled/Containers/GridNone';

// CORS ERROR

interface ActivityDocument {
  id?: string;
  name?: string;
  active?: boolean;
  creation_date?: string;
  modified_date?: string;
  type?: string;
  validity?: number;
}

const ActivityDocuments = () => {
  const [activityDocuments, setActivityDocuments] = useState<
    Array<ActivityDocument>
  >([]);

  const [selectedDocument, setSelectedDocument] =
    useState<ActivityDocument | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  const params = useParams();

  const createDocument = async (newDocument: ActivityDocument) => {
    try {
      const document: IActivityDocument = {
        name: newDocument.name!,
        format: 'image',
        active: true,
        activity: params.activityId!,
      };

      const res = await postActivityDocument(document);

      setActivityDocuments([...activityDocuments, res]);

      setSelectedDocument(null);
      setShowModal(false);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const updateDocumentStatus = async (id: string, index: number) => {
    try {
      const updatedDocument = { ...activityDocuments[index] };

      await patchActivityDocument({ active: !updatedDocument.active }, id);

      const changedDocuments = [...activityDocuments];

      updatedDocument.active = !updatedDocument.active;
      changedDocuments.splice(index, 1, updatedDocument);

      setActivityDocuments(changedDocuments);
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  //IDEAL ADICIONAR TODAS AS FUNÇÕES NESSE USEQUERY E REMOVER O USESTATE
  useQuery<ISupportTable[], AxiosError<ResponseErrors>, ISupportTable[]>(
    ['getActivityDocuments'],
    () => getDocumentList({ activity: params.activityId }),
    {
      onSuccess: (res) => setActivityDocuments(res),
      onError: (error) => toast.error(error.message),
      refetchOnMount: 'always',
    },
  );

  return (
    <Div mt="1rem" minHeight="90vh" overflowY="hidden">
      <Modal show={showModal} width="400px" height="400px">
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
            Documento: {selectedDocument?.id ? 'Edição' : 'Criação'}
          </Text>

          <Div mt="1.5rem">
            <Text as="label" mt="1.5rem" fontWeight="600">
              Documento
            </Text>
            <Input
              type="text"
              value={selectedDocument?.name || ''}
              onChange={(e) =>
                setSelectedDocument({
                  ...selectedDocument,
                  name: e.target.value,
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
          </Div>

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
              fontWeight="300"
              color="black"
              onClick={() => {
                setSelectedDocument(null);
                setShowModal(false);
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
              fontSize="1rem"
              fontWeight="300"
              color="white"
              mt={{
                xxsm: '1rem',
                xsm: '1rem',
                md: '0rem',
              }}
              onClick={() => createDocument(selectedDocument!)}
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        my="2rem"
        mb="3rem"
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Documentos
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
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
              <Div as="td" mr="0.25rem" ml="0.25rem">
                <Link
                  to="/registrations/divisions"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Divisões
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
              <Div as="td" mr="0.25rem" ml="0.25rem">
                <Link
                  to={`/registrations/divisions/${params.id}/groups`}
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Grupos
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
              <Div as="td" mr="0.25rem" ml="0.25rem">
                <Link
                  to={`/registrations/divisions/${params.id}/groups/${params.groupId}/activities`}
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: '700',
                  }}
                >
                  Atividades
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
                <Text fontWeight="700">Documentos</Text>
              </Div>
            </Flex>
            <GridNone as="tr" gridTemplateColumns="repeat(2, 1fr)">
              <Div as="th" justifySelf="start">
                Documento
              </Div>
              <Div as="th" justifySelf="end" mr="4rem">
                Status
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
            {activityDocuments.map((activityDocument, index) => {
              return (
                <Grid
                  key={activityDocument.id}
                  as="tr"
                  gridTemplateColumns={{
                    xxsm: '100%',
                    xsm: '100%',
                    md: 'repeat(2, 1fr)',
                  }}
                  gridTemplateRows={{
                    xxsm: 'repeat(2, 2rem)',
                    xsm: 'repeat(2, 2rem)',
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
                        xxsm: '0.9rem',
                        xsm: '0.9rem',
                        sm: '0.9rem',
                        md: '1rem',
                        lg: '1.2rem',
                      }}
                    >
                      {activityDocument.name}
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
                        activityDocument.active
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updateDocumentStatus(activityDocument.id!, index)
                      }
                    >
                      <Text color="white" fontSize="0.9rem">
                        {activityDocument.active ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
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
              setSelectedDocument({});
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
      >
        <Img src="/icons/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default ActivityDocuments;
