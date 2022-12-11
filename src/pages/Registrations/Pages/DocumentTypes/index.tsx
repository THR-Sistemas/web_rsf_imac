import React, { useEffect, useState } from 'react';
import Modal from 'components/Modal';
import DefaultButton from 'components/styled/Buttons/DefaultButton';
import Div from 'components/styled/Containers/Div';
import Flex from 'components/styled/Containers/Flex';
import Grid from 'components/styled/Containers/Grid';
import Img from 'components/styled/Images/Img';
import Input from 'components/styled/Inputs/Input';
import Text from 'components/styled/Texts/Text';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

interface DocumentTypeListItem {
  id?: number;
  label?: string;
  isActive?: boolean;
}

const DocumentTypes = () => {
  const [documentTypes, setDocumentTypes] = useState<
    Array<DocumentTypeListItem>
  >([]);

  const [selectedDocumentType, setSelectedDocumentType] =
    useState<DocumentTypeListItem | null>(null);

  const navigate = useNavigate();

  const createDocumentType = async (newDocumentType: DocumentTypeListItem) => {
    try {
      const { data, status } = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}temp/`,
        {
          label: newDocumentType.label,
        },
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro tentar salvar o novo Tipo de Documento');
      }

      setDocumentTypes([...documentTypes, data.documentType]);

      setSelectedDocumentType(null);
    } catch (error) {
      console.log(error);
    }
  };

  const updateDocumentType = async (
    editedDocumentType: DocumentTypeListItem,
  ) => {
    try {
      const { status } = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}temp/${editedDocumentType.id}`,
        {
          label: editedDocumentType.label,
        },
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro ao tentar editar o Tipo de Documento');
      }

      const changedDocumentTypes = [...documentTypes];

      const index = documentTypes.findIndex(
        (documentType) => documentType.id === editedDocumentType.id,
      );

      changedDocumentTypes.splice(index, 1, editedDocumentType);

      setDocumentTypes(changedDocumentTypes);

      setSelectedDocumentType(null);
    } catch (error) {
      console.log(error);
    }
  };

  const updateDocumentTypeStatus = async (id: number, index: number) => {
    try {
      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}temp/${id}`,
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro ao tentar editar o Tipo de Documento');
      }

      const changedDocumentTypes = [...documentTypes];
      const updatedDocumentType = { ...documentTypes[index] };

      updatedDocumentType.isActive = !updatedDocumentType.isActive;
      changedDocumentTypes.splice(index, 1, updatedDocumentType);

      setDocumentTypes(changedDocumentTypes);
    } catch (error) {}
  };

  useEffect(() => {
    setDocumentTypes([
      {
        id: 11,
        label: 'Test',
        isActive: false,
      },
      {
        id: 12,
        label: 'Test',
        isActive: true,
      },
      {
        id: 13,
        label: 'Test',
        isActive: false,
      },
      {
        id: 14,
        label: 'Test',
        isActive: false,
      },
      {
        id: 15,
        label: 'Test',
        isActive: true,
      },
      {
        id: 16,
        label: 'Test',
        isActive: false,
      },
      {
        id: 17,
        label: 'Test',
        isActive: true,
      },
      {
        id: 18,
        label: 'Test',
        isActive: false,
      },
      {
        id: 19,
        label: 'Test',
        isActive: true,
      },
      {
        id: 10,
        label: 'Test',
        isActive: false,
      },
    ]);
  }, []);

  return (
    <Div mt="1rem">
      <Modal show={!!selectedDocumentType} width="400px" height="400px">
        <Flex
          width="100%"
          height="100%"
          p="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text fontSize="1.8rem" textAlign="center" fontWeight="900">
            Tipo do Documento: {selectedDocumentType?.id ? 'Edição' : 'Criação'}
          </Text>

          <Div mt="1.5rem">
            <Text as="label" mt="1.5rem" fontWeight="bolder">
              Tipo do Documento
            </Text>
            <Input
              type="text"
              defaultValue={selectedDocumentType?.label || ''}
              onChange={(e) =>
                setSelectedDocumentType({
                  ...selectedDocumentType,
                  label: e.target.value,
                })
              }
              width="20rem"
              height="2.5rem"
              pl="1rem"
              bg="dark-primary-50"
              border="1px solid #DCDCDC"
              borderRadius="0.6rem"
              fontSize="1rem"
            />
          </Div>

          <Flex width="100%" mt="2rem" justifyContent="space-around">
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="0.6rem"
              bg="dark-primary-100"
              fontSize="1.1rem"
              color="black"
              onClick={() => setSelectedDocumentType(null)}
            >
              Cancelar
            </DefaultButton>
            <DefaultButton
              width="8rem"
              height="2rem"
              cursor="pointer"
              border="0"
              borderRadius="0.6rem"
              bg="green-primary-600"
              fontSize="1.1rem"
              color="white"
              onClick={() =>
                selectedDocumentType?.id
                  ? updateDocumentType(selectedDocumentType!)
                  : createDocumentType(selectedDocumentType!)
              }
            >
              Salvar
            </DefaultButton>
          </Flex>
        </Flex>
      </Modal>

      <Text
        as="h1"
        mt={{
          xsm: '1rem',
          sm: '2rem',
          '2xl': '3rem',
        }}
        textAlign="center"
        fontSize="28px"
        fontWeight="700"
        lineHeight="34px"
        color="green-primary-700"
      >
        Tipos de Documentos
      </Text>

      <Flex as="main" flexDirection="column" alignItems="center">
        <Div as="table" width="80%">
          <Div
            as="thead"
            display={{
              xsm: 'none',
              md: 'grid',
            }}
            pb="0.5rem"
            borderBottom="1px solid #353D49"
          >
            <Div as="tr" display="inline-flex" mb="1rem">
              <Div as="td">
                <Link
                  to="/registrations"
                  style={{
                    textDecoration: 'none',
                    color: '#909AAA',
                    fontWeight: 'bolder',
                  }}
                >
                  Cadastros
                </Link>
              </Div>
              <Div as="td">
                <Img
                  src="/images/chevron_left.svg"
                  style={{
                    transform: 'rotate(180deg)',
                  }}
                />
              </Div>
              <Div as="td">
                <Text fontWeight="bolder">Tipos de Documento</Text>
              </Div>
            </Div>
            <Grid as="tr" gridTemplateColumns="repeat(3, 1fr)">
              <Div as="th" justifySelf="start">
                Tipo do Documento
              </Div>
              <Div as="th" justifySelf="end" mr="2.5rem">
                Status
              </Div>
              <Div as="th" justifySelf="end" mr="1.5rem">
                Acesso
              </Div>
            </Grid>
          </Div>

          <Div
            as="tbody"
            display="block"
            maxHeight="calc(100vh - 250px)"
            overflow="auto"
            mt="0.5rem"
            className="scroll_table"
          >
            {documentTypes.map((documentType, index) => {
              return (
                <Grid
                  key={documentType.id}
                  as="tr"
                  gridTemplateColumns={{
                    xsm: '100%',
                    md: 'repeat(3, 1fr)',
                  }}
                  gridTemplateRows={{
                    xsm: 'repeat(3, 2rem)',
                    md: '100%',
                  }}
                  alignItems="center"
                  mb="1rem"
                  px="1.5rem"
                  py="0.3rem"
                  gridRowGap={{
                    xsm: '0.6rem',
                    md: '0rem',
                  }}
                  maxHeight="11rem"
                  bg="dark-primary-50"
                  borderRadius="0.65rem"
                  className="registrations_list__hover"
                >
                  <Div as="td" justifySelf="start">
                    <Text fontWeight="bolder" fontSize="1.2rem">
                      {documentType.label}
                    </Text>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                  >
                    <DefaultButton
                      width="8rem"
                      height="2rem"
                      bg={
                        documentType?.isActive
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() =>
                        updateDocumentTypeStatus(documentType.id!, index)
                      }
                    >
                      <Text color="white" fontSize="1.1rem">
                        {documentType?.isActive ? 'Ativo' : 'Inativo'}
                      </Text>
                    </DefaultButton>
                  </Div>
                  <Div
                    as="td"
                    justifySelf={{
                      xsm: 'start',
                      md: 'end',
                    }}
                    onClick={() =>
                      navigate(
                        `/registrations/document-types/${documentType.id}`,
                      )
                    }
                  >
                    <Img src="/images/arrow_icon.svg" cursor="pointer" />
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
            onClick={() => setSelectedDocumentType({})}
          >
            <Text textAlign="right" color="blue-positive" fontWeight="bolder">
              + Adicionar novo item
            </Text>
          </Div>
        </Flex>
      </Flex>

      <Div
        display={{
          xsm: 'none',
          md: 'block',
        }}
        position="absolute"
        right="1.3rem"
        bottom="1.3rem"
      >
        <Img src="/images/brasil_icon.svg" />
      </Div>
    </Div>
  );
};

export default DocumentTypes;
