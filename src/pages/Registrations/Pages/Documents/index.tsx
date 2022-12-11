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
import { Link } from 'react-router-dom';

interface DocumentListItem {
  id?: number;
  label?: string;
  isActive?: boolean;
}

const Documents = () => {
  const [documents, setDocuments] = useState<Array<DocumentListItem>>([]);

  const [selectedDocument, setSelectedDocument] =
    useState<DocumentListItem | null>(null);

  const createDocument = async (newDocument: DocumentListItem) => {
    try {
      const { data, status } = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}temp/`,
        {
          label: newDocument.label,
        },
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro tentar salvar o novo Documento');
      }

      setDocuments([...documents, data.document]);

      setSelectedDocument(null);
    } catch (error) {
      console.log(error);
    }
  };

  const updateDocument = async (editedDocument: DocumentListItem) => {
    try {
      const { status } = await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}temp/${editedDocument.id}`,
        {
          label: editedDocument.label,
        },
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro ao tentar editar o novo Documento');
      }

      const changedDocuments = [...documents];

      const index = documents.findIndex(
        (document) => document.id === editedDocument.id,
      );

      changedDocuments.splice(index, 1, editedDocument);

      setDocuments(changedDocuments);

      setSelectedDocument(null);
    } catch (error) {
      console.log(error);
    }
  };

  const updateDocumentStatus = async (id: number, index: number) => {
    try {
      const { status } = await axios.patch(
        `${process.env.REACT_APP_BACKEND_URL}temp/${id}`,
      );

      if (status !== 200) {
        throw Error('Ocorreu um erro ao tentar editar o novo Documento');
      }

      const changedDocuments = [...documents];
      const updatedDocument = { ...documents[index] };

      updatedDocument.isActive = !updatedDocument.isActive;
      changedDocuments.splice(index, 1, updatedDocument);

      setDocuments(changedDocuments);
    } catch (error) {}
  };

  useEffect(() => {
    setDocuments([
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
      <Modal show={!!selectedDocument} width="400px" height="400px">
        <Flex
          width="100%"
          height="100%"
          p="2rem"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
        >
          <Text fontSize="1.8rem" textAlign="center" fontWeight="900">
            Documento: {selectedDocument?.id ? 'Edição' : 'Criação'}
          </Text>

          <Div mt="1.5rem">
            <Text as="label" mt="1.5rem" fontWeight="bolder">
              Documento
            </Text>
            <Input
              type="text"
              defaultValue={selectedDocument?.label || ''}
              onChange={(e) =>
                setSelectedDocument({
                  ...selectedDocument,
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
              onClick={() => setSelectedDocument(null)}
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
                selectedDocument?.id
                  ? updateDocument(selectedDocument!)
                  : createDocument(selectedDocument!)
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
        Documentos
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
                <Text fontWeight="bolder">Documentos</Text>
              </Div>
            </Div>
            <Grid as="tr" gridTemplateColumns="repeat(2, 1fr)">
              <Div as="th" justifySelf="start">
                Documento
              </Div>
              <Div as="th" justifySelf="end" mr="4rem">
                Status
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
            {documents.map((document, index) => {
              return (
                <Grid
                  key={document.id}
                  as="tr"
                  gridTemplateColumns={{
                    xsm: '100%',
                    md: 'repeat(2, 1fr)',
                  }}
                  gridTemplateRows={{
                    xsm: 'repeat(2, 2rem)',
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
                      {document.label}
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
                        document?.isActive
                          ? 'blue-positive'
                          : 'dark-primary-200'
                      }
                      border="0px"
                      borderRadius="1rem"
                      cursor="pointer"
                      onClick={() => updateDocumentStatus(document.id!, index)}
                    >
                      <Text color="white" fontSize="1.1rem">
                        {document?.isActive ? 'Ativo' : 'Inativo'}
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
            onClick={() => setSelectedDocument({})}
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

export default Documents;
